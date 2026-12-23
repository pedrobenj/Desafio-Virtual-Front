import { Logo } from "@/components/brand/logo";
import { getOrganizador } from "@/server/api/endpoints/publico";

interface SiteLogoProps {
  stacked?: boolean;
  className?: string;
}

export async function SiteLogo(props: SiteLogoProps) {
  return <Logo organizador={await getOrganizador()} {...props} />;
}
