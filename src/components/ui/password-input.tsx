"use client";

import { Eye, EyeOff, LockKeyhole } from "lucide-react";
import { useState, type ComponentProps } from "react";
import { IconInput } from "./icon-input";

export function PasswordInput(props: Omit<ComponentProps<"input">, "type">) {
  const [isVisible, setIsVisible] = useState(false);
  const Icon = isVisible ? EyeOff : Eye;
  return (
    <IconInput
      {...props}
      icon={LockKeyhole}
      type={isVisible ? "text" : "password"}
      autoCapitalize="none"
      spellCheck={false}
      action={
        <button
          type="button"
          aria-label={isVisible ? "Esconder senha" : "Mostrar senha"}
          onClick={() => setIsVisible(!isVisible)}
          className="text-brand grid size-11 place-items-center rounded-xl"
        >
          <Icon className="size-5" aria-hidden="true" />
        </button>
      }
    />
  );
}
