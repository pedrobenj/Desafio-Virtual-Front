import type { ComponentProps } from "react";
import { Logo } from "@/components/brand/logo";
import { getOrganizador } from "@/server/api/endpoints/publico";

type SiteLogoProps = Omit<ComponentProps<typeof Logo>, "organizador">;

export async function SiteLogo(props: SiteLogoProps) {
  return <Logo organizador={await getOrganizador()} {...props} />;
}
