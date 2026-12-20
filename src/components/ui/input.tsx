import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Shared chrome for `Input`, `Textarea`, and field-style triggers
 * (e.g. the date picker), in the Carriera field style: the `--field` fill,
 * a `--border` hairline, and a foreground border on focus.
 */
export const fieldChromeClassName = cn(
  "border-border bg-field flex w-full min-w-0 rounded-lg border text-sm",
  "text-foreground placeholder:text-muted-foreground",
  "transition-colors outline-none focus-visible:border-foreground",
  "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
);

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  function Input({ className, type, ...props }, ref) {
    return (
      <input
        ref={ref}
        data-slot="input"
        type={type}
        className={cn(fieldChromeClassName, "h-11 px-4 leading-tight", className)}
        {...props}
      />
    );
  },
);

export { Input };
