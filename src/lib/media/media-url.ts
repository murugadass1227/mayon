/**
 * Detects whether a media URL points to a supported HTML5 video asset.
 */
export function isVideoAssetUrl(src?: string | null): boolean {
  if (!src) return false;
  return /\.(mp4|webm|mov)(\?.*)?$/i.test(src.trim());
}
