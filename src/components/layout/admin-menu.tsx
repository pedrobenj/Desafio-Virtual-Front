"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ResponsiveDialog } from "@/components/ui/responsive-dialog";
import { cn } from "@/lib/utils/cn";
import { ADMIN_GROUPS, isAreaActive } from "./admin-areas";
import { LogoutButton } from "./logout-button";

interface AdminMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AdminMenu({ open, onOpenChange }: AdminMenuProps) {
  const pathname = usePathname();
  return (
    <ResponsiveDialog open={open} onOpenChange={onOpenChange} title="Todas as áreas">
      <nav aria-label="Todas as áreas" className="grid grid-cols-2 gap-2.5">
        {ADMIN_GROUPS.flatMap((group) => group.areas).map((area) => (
          <Link
            key={area.href}
            href={area.href}
            onClick={() => onOpenChange(false)}
            aria-current={isAreaActive(area.href, pathname) ? "page" : undefined}
            className={cn(
              "rounded-control flex min-h-14 min-w-0 items-center px-3.5 py-2 leading-tight font-semibold",
              isAreaActive(area.href, pathname) ? "bg-highlight" : "bg-surface-muted",
            )}
          >
            {area.label}
          </Link>
        ))}
      </nav>
      <Button asChild block variant="outline" size="md">
        <Link href="/">Ver o site</Link>
      </Button>
      <LogoutButton />
    </ResponsiveDialog>
  );
}
