"use client";

import { useSyncExternalStore } from "react";

export interface WebGLCapability {
  checked: boolean;
  supported: boolean;
  maxTextureSize: number;
}

const SERVER_SNAPSHOT: WebGLCapability = {
  checked: false,
  supported: false,
  maxTextureSize: 0,
};

let cachedClientSnapshot: WebGLCapability | null = null;

export function detectWebGL2(): WebGLCapability {
  if (typeof document === "undefined") {
    return SERVER_SNAPSHOT;
  }
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2");
    if (!gl) return { checked: true, supported: false, maxTextureSize: 0 };
    const maxTextureSize = Number(gl.getParameter(gl.MAX_TEXTURE_SIZE) || 0);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return {
      checked: true,
      supported: maxTextureSize >= 2048,
      maxTextureSize,
    };
  } catch {
    return { checked: true, supported: false, maxTextureSize: 0 };
  }
}

const subscribe = () => () => {};

function getClientSnapshot(): WebGLCapability {
  if (!cachedClientSnapshot) {
    cachedClientSnapshot = detectWebGL2();
  }
  return cachedClientSnapshot;
}

export function useWebGLSupport(): WebGLCapability {
  return useSyncExternalStore(subscribe, getClientSnapshot, () => SERVER_SNAPSHOT);
}
