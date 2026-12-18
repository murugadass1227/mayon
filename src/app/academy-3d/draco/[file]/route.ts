import { readFile } from "node:fs/promises";
import path from "node:path";

// Only needed for approved Draco-compressed uploads. Ship the decoder supplied
// with the installed Three version, without requests to a third-party CDN.
const files = ["draco_decoder.wasm", "draco_wasm_wrapper.js", "draco_decoder.js"];

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return files.map(file => ({ file }));
}

export async function GET(_: Request, { params }: { params: Promise<{file: string}> }) {
  const { file } = await params;
  if (!files.includes(file)) return new Response(null, { status: 404 });
  const decoder = await readFile(path.join(process.cwd(), "node_modules/three/examples/jsm/libs/draco/gltf", file));
  return new Response(new Uint8Array(decoder), {
    headers: { "Content-Type": file.endsWith(".wasm") ? "application/wasm" : "text/javascript" },
  });
}
