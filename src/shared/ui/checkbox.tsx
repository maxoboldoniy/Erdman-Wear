import * as React from "react";

import { cn } from "@/shared/lib/utils";

type CheckboxProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      type="checkbox"
      className={cn(
        "focus-ring h-4 w-4 rounded border border-border bg-card text-primary accent-primary",
        className
      )}
      {...props}
    />
  )
);

Checkbox.displayName = "Checkbox";