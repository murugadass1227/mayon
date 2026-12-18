// @vitest-environment node
import { readFileSync } from "node:fs";
import { describe, expect, it, vi, beforeEach } from "vitest";
import manifest from "../../public/academy-3d/manifest.json";
import { parseAcademyUpload } from "@/lib/academy/upload";
import { POST } from "@/app/api/admin/academy-assets/route";
import { GET } from "@/app/api/academy-assets/[id]/route";

const auth = vi.hoisted(() => ({
  requireAdminAction: vi.fn(), createAdminSupabaseClient: vi.fn(), createServerSupabaseClient: vi.fn(),
}));
vi.mock("@/lib/auth/admin", () => auth);
vi.mock("@/lib/supabase/server", () => auth);
vi.mock("@/lib/supabase/env", () => ({
  getSupabasePublicConfig: () => ({ url: "https://storage.example.org" }),
}));

const origin = "https://academy.example.org";
const poster = readFileSync("public" + manifest.posters.home);
const model = readFileSync("public" + manifest.models.home);
function upload(bytes: Buffer, name = "set.glb", type = "application/octet-stream", kind = "model") {
  const body = new FormData();
  body.append("file", new Blob([new Uint8Array(bytes)], { type }), name);
  body.append("kind", kind);
  return new Request(origin + "/api/admin/academy-assets", { method: "POST", headers: { origin }, body });
}

function withExternalDependency() {
  const end = 20 + model.readUInt32LE(12);
  const info = JSON.parse(model.toString("utf8", 20, end));
  info.images = [{ uri: "https://untrusted.example.org/texture.png" }];
  const json = JSON.stringify(info);
  const part = Buffer.from(json.padEnd(Math.ceil(json.length / 4) * 4));
  const modified = Buffer.concat([model.subarray(0, 20), part, model.subarray(end)]);
  modified.writeUInt32LE(modified.length, 8);
  modified.writeUInt32LE(part.length, 12);
  return modified;
}

describe("academy asset validation", () => {
  it.each(Object.values(manifest.models))("accepts bundled self-contained GLB %s", async path => {
    const result = await parseAcademyUpload(upload(readFileSync("public" + path)));
    expect(result.type).toBe("model/gltf-binary");
  });

  it("rejects GLBs with external dependencies or truncated chunks", async () => {
    await expect(parseAcademyUpload(upload(withExternalDependency()))).rejects.toThrow("self-contained");
    await expect(parseAcademyUpload(upload(model.subarray(0, 128)))).rejects.toThrow();
  });

  it("decodes a local WebP and rejects renamed files and forged media types", async () => {
    const result = await parseAcademyUpload(upload(poster, "opening.webp", "image/webp", "poster"));
    expect(result.kind).toBe("poster");
    await expect(parseAcademyUpload(upload(poster, "opening.png", "image/png", "poster"))).rejects.toThrow();
    await expect(parseAcademyUpload(upload(model, "set.glb", "text/html"))).rejects.toThrow();
    await expect(parseAcademyUpload(upload(poster, "clip.mp4", "video/mp4", "video"))).rejects.toThrow();
  });

  it("requires a video handler and media data in the MP4 container", async () => {
    function box(tag: string, data: Buffer) {
      const buf = Buffer.concat([Buffer.alloc(4), Buffer.from(tag), data]);
      buf.writeUInt32BE(buf.length);
      return buf;
    }
    const handler = Buffer.alloc(24);
    handler.write("vide", 8);
    const video = Buffer.concat([
      box("ftyp", Buffer.from("isom0000")),
      box("moov", box("trak", box("mdia", box("hdlr", handler)))),
      box("mdat", Buffer.alloc(128)),
    ]);
    const parse = () => parseAcademyUpload(upload(video, "clip.mp4", "video/mp4", "video"));
    await expect(parse()).resolves.toMatchObject({ ext: "mp4" });
    video.write("soun", video.indexOf("vide"));
    await expect(parse()).rejects.toThrow("video track");
  });

  it("limits both request size and the selected asset kind", async () => {
    const req = upload(model);
    req.headers.set("content-length", String(25 * 1024 * 1024));
    await expect(parseAcademyUpload(req)).rejects.toMatchObject({ status: 413 });
    const large = upload(Buffer.alloc(4 * 1024 * 1024 + 1), "huge.png", "image/png", "poster");
    await expect(parseAcademyUpload(large)).rejects.toMatchObject({ status: 413 });
  });
});

describe("academy asset routes", () => {
  const id = "de7a31c6-87a0-45cf-9c3e-84d6234afc25";
  const key = id + ".glb";
  const link = "https://storage.example.org/storage/v1/object/sign/academy-3d-assets/" + key + "?token=abc";
  const get = () => GET(new Request(origin + "/api/academy-assets/" + id), { params: Promise.resolve({ id }) });

  beforeEach(() => {
    vi.resetAllMocks();
    auth.requireAdminAction.mockResolvedValue({ userId: id, email: "editor@example.org" });
  });

  it("blocks unauthenticated or cross-origin requests before accessing privileged storage", async () => {
    auth.requireAdminAction.mockRejectedValueOnce(new Error("Unauthorized"));
    expect((await POST(upload(model))).status).toBe(401);
    const foreign = upload(model);
    foreign.headers.set("origin", "https://foreign.example.org");
    expect((await POST(foreign)).status).toBe(403);
    expect(auth.createAdminSupabaseClient).not.toHaveBeenCalled();
  });

  it("writes opaque private keys and rolls back if the audit entry fails", async () => {
    const put = vi.fn().mockResolvedValue({ error: null });
    const remove = vi.fn().mockResolvedValue({ error: null });
    const insert = vi.fn().mockResolvedValue({ error: null });
    const drop = vi.fn();
    auth.createAdminSupabaseClient.mockReturnValue({
      storage: { from: () => ({ upload: put, remove }) },
      from: () => ({ insert, delete: () => ({ eq: drop }) }),
    });
    const response = await POST(upload(model));
    const result = await response.json();
    expect(response.status).toBe(201);
    expect(put).toHaveBeenCalledWith(result.id + ".glb", expect.any(Buffer), expect.objectContaining({ upsert: false }));
    expect(insert).toHaveBeenCalledWith(expect.objectContaining({
      entity_id: result.id, action: "upload", actor_id: id, brand_key: "academy",
    }));
    insert.mockResolvedValueOnce({ error: null }).mockResolvedValueOnce({ error: new Error("Audit failed") });
    expect((await POST(upload(model))).status).toBe(502);
    expect(remove).toHaveBeenCalledWith([put.mock.calls[1]![0]]);
    expect(drop).toHaveBeenCalledOnce();
  });

  it("uses user-scoped RLS, denies missing assets and only redirects to signed storage links", async () => {
    const lookup = vi.fn().mockResolvedValueOnce({ data: null }).mockResolvedValue({ data: { storage_path: key } });
    const sign = vi.fn()
      .mockResolvedValueOnce({ data: { signedUrl: link.replace("storage.", "foreign.") } })
      .mockResolvedValueOnce({ data: { signedUrl: link } });
    auth.createServerSupabaseClient.mockResolvedValue({
      from: () => ({ select: () => ({ eq: () => ({ maybeSingle: lookup }) }) }),
      storage: { from: () => ({ createSignedUrl: sign }) },
    });
    expect((await get()).status).toBe(404);
    expect(sign).not.toHaveBeenCalled();
    expect((await get()).status).toBe(404);
    const response = await get();
    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe(link);
    expect(response.headers.get("cache-control")).toContain("no-store");
    expect(sign).toHaveBeenCalledWith(key, 300);
    expect(auth.createAdminSupabaseClient).not.toHaveBeenCalled();
  });
});
