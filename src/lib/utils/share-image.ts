export interface ShareImageData {
  organizador: string;
  nome: string;
  km: string;
  detalhe: string;
  /** SVG da medalha já na tela, serializado. */
  medalSvg: string;
}

const SIZE = { width: 1080, height: 1350 };

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = url;
  });
}

/** Desenha o cartão no aparelho da pessoa: nada é enviado ao servidor. */
export async function createShareImage(data: ShareImageData): Promise<File> {
  const canvas = document.createElement("canvas");
  canvas.width = SIZE.width;
  canvas.height = SIZE.height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("canvas indisponível");
  const root = getComputedStyle(document.documentElement);
  const display = `${root.getPropertyValue("--font-barlow-condensed") || "sans-serif"}, sans-serif`;
  const sans = `${root.getPropertyValue("--font-barlow") || "sans-serif"}, sans-serif`;
  await document.fonts.ready;

  context.fillStyle = "#FF6A1F";
  context.fillRect(0, 0, SIZE.width, SIZE.height);
  const url = URL.createObjectURL(new Blob([data.medalSvg], { type: "image/svg+xml" }));
  try {
    context.drawImage(await loadImage(url), 420, 0, 780, 800);
  } finally {
    URL.revokeObjectURL(url);
  }
  context.fillStyle = "#171433";
  context.font = `italic 800 72px ${display}`;
  data.organizador.split("\n").forEach((line, index) => context.fillText(line, 72, 130 + index * 70));
  context.font = `600 48px ${sans}`;
  context.fillText(data.nome, 72, 960);
  context.font = `italic 800 260px ${display}`;
  context.fillText(data.km, 72, 1180);
  const kmWidth = context.measureText(data.km).width;
  context.font = `italic 800 100px ${display}`;
  context.fillText("km", 72 + kmWidth + 24, 1180);
  context.font = `600 48px ${sans}`;
  context.fillText(data.detalhe, 72, 1260, SIZE.width - 144);

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("imagem não gerada");
  return new File([blob], "meu-desafio.png", { type: "image/png" });
}

/** Folha de compartilhamento do aparelho; onde não existe, baixa a imagem. */
export async function shareOrDownload(file: File): Promise<"shared" | "downloaded" | "cancelled"> {
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] });
      return "shared";
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return "cancelled";
    }
  }
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = file.name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return "downloaded";
}
