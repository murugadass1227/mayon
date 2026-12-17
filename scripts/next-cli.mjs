import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const args = process.argv.slice(2);
const command = args[0] ?? "dev";

let useWasmFallback = false;
if (process.platform === "win32") {
  try {
    const nativePkg = require.resolve("@next/swc-win32-x64-msvc/next-swc.win32-x64-msvc.node");
    require(nativePkg);
  } catch {
    useWasmFallback = true;
  }
}

const nextBin = require.resolve("next/dist/bin/next");
const nextArgs = [...args];
const env = { ...process.env };

if (useWasmFallback) {
  env.NEXT_TEST_WASM = "1";
  env.NEXT_TEST_WASM_DIR = path.resolve(process.cwd(), "node_modules/@next/swc-wasm-nodejs");
  if (
    (command === "build" || command === "dev") &&
    !nextArgs.includes("--webpack") &&
    !nextArgs.includes("--turbo")
  ) {
    nextArgs.push("--webpack");
  }
}

const result = spawnSync(process.execPath, [nextBin, ...nextArgs], {
  stdio: "inherit",
  env,
});

process.exit(result.status ?? 1);
