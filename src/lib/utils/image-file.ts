const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_BYTES = 5 * 1024 * 1024;

export const IMAGE_ACCEPT = IMAGE_TYPES.join(",");

export function imageError(file: File): string | undefined {
  if (!IMAGE_TYPES.includes(file.type)) return "Envie uma imagem em JPG, PNG ou WEBP.";
  if (file.size > MAX_BYTES) return "A imagem pode ter até 5 MB.";
  return undefined;
}
