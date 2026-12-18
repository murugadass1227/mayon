import sharp from "sharp";
import { z } from "zod";
import { assetKinds } from "./story";

const MiB = 1024 * 1024;
const limits = { model: 12, poster: 4, video: 24 } as const;
const maximumBody = limits.video * MiB + 65536;
const mime = {
  glb: "model/gltf-binary",
  mp4: "video/mp4",
  jpg: "image/jpeg",
  webp: "image/webp",
  png: "image/png",
} as const;

export class InvalidAsset extends Error {
  constructor(message: string, readonly status = 400) {
    super(message);
  }
}

async function imagePixels(bytes: Buffer, type: string) {
  // Prevent vector documents or arbitrary binaries from reaching image decoders.
  const raster =
    bytes.subarray(0, 3).equals(Buffer.from([255, 216, 255])) ? "jpeg" :
    bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])) ? "png" :
    bytes.toString("latin1", 0, 4) === "RIFF" && bytes.toString("latin1", 8, 12) === "WEBP" ? "webp" : null;
  if (!raster || type !== "image/" + raster) throw new InvalidAsset("Invalid image signature.");
  const image = sharp(bytes, { limitInputPixels: 16 * MiB, failOn: "warning" });
  const info = await image.metadata();
  if (info.format !== raster || (info.pages ?? 1) !== 1) throw new InvalidAsset("Please use a still image.");
  await image.resize(1, 1).raw().toBuffer();
  return info.width * info.height;
}

const index = z.number().int().nonnegative();
const span = z.object({
  buffer: index,
  byteLength: index.positive().max(64 * MiB),
  byteOffset: index.default(0),
});
const gltf = z.object({
  asset: z.object({ version: z.literal("2.0") }),
  buffers: z.array(z.object({ byteLength: index.positive().max(64 * MiB) })).min(1).max(2),
  bufferViews: z.array(span.extend({
    extensions: z.object({
      EXT_meshopt_compression: span.extend({
        byteStride: index.positive().max(256),
        count: index.positive().max(3_000_000),
      }).optional(),
    }).optional(),
  })).min(1).max(8192),
  accessors: z.array(z.object({
    count: index.positive().max(3_000_000),
    bufferView: index.optional(),
  })).min(1).max(8192),
  meshes: z.array(z.object({
    primitives: z.array(z.object({
      attributes: z.object({ POSITION: index }),
      extensions: z.object({
        KHR_draco_mesh_compression: z.object({ bufferView: index }).optional(),
      }).optional(),
    })).min(1),
  })).min(1).max(2048),
  nodes: z.array(z.object({ mesh: index.optional() })).min(1).max(8192),
  scenes: z.array(z.object({ nodes: z.array(index).min(1) })).min(1),
  images: z.array(z.object({
    bufferView: index,
    mimeType: z.enum(["image/png", "image/jpeg", "image/webp"]),
  })).max(32).default([]),
});

async function checkGlb(bytes: Buffer) {
  const invalid = new InvalidAsset("Use a self-contained GLB 2.0 model with embedded buffers and images.");
  if (bytes.length < 32 || bytes.toString("latin1", 0, 4) !== "glTF" ||
      bytes.readUInt32LE(4) !== 2 || bytes.readUInt32LE(8) !== bytes.length ||
      bytes.toString("latin1", 16, 20) !== "JSON") throw invalid;

  const jsonLength = bytes.readUInt32LE(12);
  const bin = 20 + jsonLength;
  if (jsonLength > 2 * MiB || jsonLength % 4 || bin + 8 >= bytes.length ||
      bytes.readUInt32LE(bin + 4) !== 0x004e4942 || bytes.readUInt32LE(bin) !== bytes.length - bin - 8 ||
      bytes.length % 4) throw invalid;

  // Check even optional extensions and extras before Zod strips unknown fields.
  const json = new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(20, bin));
  const raw: unknown = JSON.parse(json, (key, value: unknown) => {
    if (/^(?:uri|url|__proto__|prototype|constructor)$/i.test(key)) throw invalid;
    return value;
  });
  const model = gltf.parse(raw);
  const payload = bytes.subarray(bin + 8);
  const length = model.buffers[0]!.byteLength;
  if (length > payload.length || payload.length - length > 3 ||
      !model.nodes.some(n => n.mesh !== undefined && model.meshes[n.mesh]) ||
      model.scenes.some(s => s.nodes.some(n => !model.nodes[n]))) throw invalid;

  let decoded = 0;
  for (const view of model.bufferViews) {
    const target = model.buffers[view.buffer];
    if (!target || view.byteOffset + view.byteLength > target.byteLength) throw invalid;
    // Meshopt's virtual fallback buffer has no URI. Only its compressed source is stored in BIN.
    const packed = view.extensions?.EXT_meshopt_compression;
    const source = packed ?? view;
    if (source.buffer !== 0 || source.byteOffset + source.byteLength > length ||
        (packed && packed.count * packed.byteStride !== view.byteLength)) throw invalid;
    decoded += view.byteLength;
    if (decoded > 64 * MiB) throw invalid;
  }
  for (const accessor of model.accessors) {
    if (accessor.bufferView !== undefined && !model.bufferViews[accessor.bufferView]) throw invalid;
  }
  for (const mesh of model.meshes) {
    for (const primitive of mesh.primitives) {
      const position = model.accessors[primitive.attributes.POSITION];
      const draco = primitive.extensions?.KHR_draco_mesh_compression;
      if (!position || (draco ? !model.bufferViews[draco.bufferView] : position.bufferView === undefined)) throw invalid;
    }
  }
  let pixels = 0;
  for (const image of model.images) {
    const view = model.bufferViews[image.bufferView];
    if (!view || view.buffer !== 0) throw invalid;
    pixels += await imagePixels(payload.subarray(view.byteOffset, view.byteOffset + view.byteLength), image.mimeType);
    if (pixels > 32 * MiB) throw invalid;
  }
}

// Check the ISO BMFF container and video track. Do not accept audio renamed to .mp4.
function checkMp4(bytes: Buffer) {
  const invalid = new InvalidAsset("Use an MP4 file containing a video track.");
  let video = false;
  let media = false;
  function boxes(start: number, end: number, path: string) {
    while (start < end) {
      if (end - start < 8) throw invalid;
      const size = bytes.readUInt32BE(start);
      const name = bytes.toString("latin1", start + 4, start + 8);
      const body = start + (size === 1 ? 16 : 8);
      if (body > end) throw invalid;
      const next = size === 0 ? end : start + (size === 1 ? Number(bytes.readBigUInt64BE(start + 8)) : size);
      if (next < body || next > end) throw invalid;
      const key = path + "/" + name;
      if (!start && (name !== "ftyp" || next - body < 8 || !/^(isom|iso[2-9]|mp4[12]|avc1|M4V )$/.test(bytes.toString("latin1", body, body + 4)))) throw invalid;
      if (key === "/mdat" && next > body) media = true;
      if (key === "/moov/trak/mdia/hdlr" && next - body >= 24 && bytes.toString("latin1", body + 8, body + 12) === "vide") video = true;
      if (["/moov", "/moov/trak", "/moov/trak/mdia"].includes(key)) boxes(body, next, key);
      start = next;
    }
  }
  boxes(0, bytes.length, "");
  if (!media || !video) throw invalid;
}

export async function parseAcademyUpload(req: Request) {
  const contentType = req.headers.get("content-type") ?? "";
  if (!req.body || !/^multipart\/form-data;/i.test(contentType)) {
    throw new InvalidAsset("Expected a multipart upload.", 415);
  }

  // Also enforce the body limit for chunked requests before materializing multipart data.
  const tooLarge = new InvalidAsset("The upload exceeds 24 MiB.", 413);
  if (Number(req.headers.get("content-length")) > maximumBody) throw tooLarge;
  let total = 0;
  const body = req.body.pipeThrough(new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      total += chunk.byteLength;
      if (total > maximumBody) throw tooLarge;
      controller.enqueue(chunk);
    },
  }));
  const form = await new Response(body, { headers: { "Content-Type": contentType } }).formData();
  const file = form.get("file");
  const kind = z.enum(assetKinds).parse(form.get("kind"));
  const alt = z.string().trim().max(180).regex(/^[^<>\p{Cc}]*$/u).parse(form.get("alt") ?? "");
  if (!file || typeof file === "string" || !file.size || form.getAll("file").length !== 1) {
    throw new InvalidAsset("Select one non-empty file.");
  }
  if (file.size > limits[kind] * MiB) {
    throw new InvalidAsset("This asset must be at most " + limits[kind] + " MiB.", 413);
  }
  const filename = file.name.replace(/[^\p{L}\p{N}._ -]/gu, "_").slice(-140);
  const ext = filename.split(".").pop()?.toLowerCase().replace(/^jpeg$/, "jpg");
  const allowed = kind === "model" ? ["glb"] : kind === "video" ? ["mp4"] : ["jpg", "png", "webp"];
  if (!filename.includes(".") || !ext || !allowed.includes(ext)) throw new InvalidAsset("Incorrect file extension.", 415);
  const type = mime[ext as keyof typeof mime];
  if (file.type && file.type !== "application/octet-stream" && file.type !== type) {
    throw new InvalidAsset("The media type does not match the file extension.", 415);
  }
  const bytes = Buffer.from(await file.arrayBuffer());
  if (kind === "model") await checkGlb(bytes);
  else if (kind === "poster") await imagePixels(bytes, type);
  else checkMp4(bytes);
  return { kind, filename, alt, type, ext, bytes };
}
