import { ConfigurarView } from "./configurar-view";

interface ConfigurarLoaderProps {
  params: Promise<{ id: string }>;
}

export async function ConfigurarLoader({ params }: ConfigurarLoaderProps) {
  return <ConfigurarView id={(await params).id} />;
}
