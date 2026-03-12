import * as React from "react";

import { cn } from "@/lib/utils";
import { HugeiconsIcon } from "@hugeicons/react";
import { AlertCircle } from "@hugeicons/core-free-icons";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <div className="relative">
      <textarea
        data-slot="textarea"
        className={cn(
          "border-grey-500 disabled:text-grey-200 disabled:border-grey-200 focus-visible:border-primary focus-visible:ring-primary placeholder:text-grey-300 aria-invalid:border-error aria-invalid:ring-error flex field-sizing-content min-h-16 w-full min-w-0 rounded-lg border bg-transparent px-4 py-2 text-black transition-colors outline-none focus-visible:ring disabled:pointer-events-none disabled:cursor-not-allowed aria-invalid:pr-8 aria-invalid:ring aria-invalid:[&+svg]:inline!",
          className
        )}
        {...props}
      />
      <HugeiconsIcon
        data-alert
        icon={AlertCircle}
        fill="var(--color-error)"
        className="absolute top-2 right-2 hidden text-white"
      />
    </div>
  );
}

export { Textarea };
