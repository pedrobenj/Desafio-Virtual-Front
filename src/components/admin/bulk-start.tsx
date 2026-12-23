"use client";

import { ListChecks } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BulkStartProps {
  onStart: () => void;
}

export function BulkStart({ onStart }: BulkStartProps) {
  return (
    <Button variant="outline" size="md" className="md:self-start" onClick={onStart}>
      <ListChecks aria-hidden="true" /> Marcar vários
    </Button>
  );
}
