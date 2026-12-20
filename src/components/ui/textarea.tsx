import * as React from "react";

import { fieldChromeClassName } from "@/components/ui/input";
import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(fieldChromeClassName, "min-h-16 px-4 py-3", className)}
      {...props}
    />
  );
}

export { Textarea };
