import type { ReactNode } from "react";

interface FormErrorProps {
  id?: string;
  children: ReactNode;
}

export function FormError({ id, children }: FormErrorProps) {
  if (!children) return null;
  return (
    <p id={id} role="alert" className="text-danger font-semibold">
      {children}
    </p>
  );
}
