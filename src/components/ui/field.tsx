import { useId, type ReactNode } from "react";
import { cn } from "@/lib/utils/cn";
import { FormError } from "./form-error";

interface FieldControlProps {
  id: string;
  "aria-invalid": boolean | undefined;
  "aria-describedby": string | undefined;
}

interface FieldProps {
  label: string;
  error?: string;
  hint?: string;
  className?: string;
  children: (control: FieldControlProps) => ReactNode;
}

export function Field({ label, error, hint, className, children }: FieldProps) {
  const id = useId();
  const messageId = `${id}-message`;
  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-[15px] font-semibold">
        {label}
      </label>
      {children({
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": error || hint ? messageId : undefined,
      })}
      {error ? (
        <FormError id={messageId}>{error}</FormError>
      ) : (
        hint && (
          <p id={messageId} className="text-muted text-[15px]">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
