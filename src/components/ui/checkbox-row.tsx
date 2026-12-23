import { useId, type ComponentProps } from "react";

interface CheckboxRowProps extends ComponentProps<"input"> {
  label: string;
}

export function CheckboxRow({ label, ...props }: CheckboxRowProps) {
  const id = useId();
  return (
    <div className="flex min-h-11 items-center gap-3">
      <input id={id} type="checkbox" className="accent-cta size-6 flex-none" {...props} />
      <label htmlFor={id} className="flex-1 cursor-pointer py-1.5">
        {label}
      </label>
    </div>
  );
}
