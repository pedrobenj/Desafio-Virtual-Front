import { notFound } from "next/navigation";
import { ApiError } from "@/server/api/api-error";
import { getCompraComboPublica } from "@/server/api/endpoints/publico";
import { CompraComboView } from "./compra-combo-view";

interface CompraComboLoaderProps {
  params: Promise<{ codigo: string }>;
}

async function load(codigo: string) {
  try {
    return await getCompraComboPublica(codigo);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  }
}

export async function CompraComboLoader({ params }: CompraComboLoaderProps) {
  return <CompraComboView initial={await load((await params).codigo)} />;
}
