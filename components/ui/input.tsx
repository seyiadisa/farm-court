import * as React from "react";

import { cn } from "@/lib/utils";
import {
  AlertCircle,
  EyeIcon,
  ViewOffSlashIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

function Input({
  className,
  type,
  variant = "default",
  showPassword,
  setShowPassword,
  ...props
}: React.ComponentProps<"input"> & {
  variant?: "sm" | "default" | "large";
  showPassword?: boolean;
  setShowPassword?: () => void;
}) {
  return (
    <div className="relative">
      <input
        type={type}
        data-size={variant}
        data-slot="input"
        className={cn(
          "border-grey-500 disabled:text-grey-200 file:text-foreground disabled:border-grey-200 focus-visible:border-primary focus-visible:ring-primary placeholder:text-grey-300 aria-invalid:border-error aria-invalid:ring-error h-8 w-full min-w-0 rounded-lg border bg-transparent px-4 py-2 text-black transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:ring disabled:pointer-events-none disabled:cursor-not-allowed aria-invalid:ring data-[size=default]:h-11 data-[size=large]:h-13 data-[size=sm]:h-9 aria-invalid:[&+svg]:inline!",
          className
        )}
        {...props}
      />
      <HugeiconsIcon
        data-alert
        icon={AlertCircle}
        fill="var(--color-error)"
        className={cn(
          "absolute top-1/2 hidden size-4 -translate-y-1/2 text-white",
          setShowPassword ? "right-12" : "right-4"
        )}
      />
      {setShowPassword && (
        <button
          type="button"
          className="text-main-500 disabled:text-grey-200 absolute top-1/2 right-3 -translate-y-1/2"
          onClick={setShowPassword}
        >
          <HugeiconsIcon
            icon={showPassword ? ViewOffSlashIcon : EyeIcon}
            className="size-4"
          />
        </button>
      )}
    </div>
  );
}

export { Input };
