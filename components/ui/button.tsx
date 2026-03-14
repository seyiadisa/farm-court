import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center active:ring active:ring-offset-1 active:ring-primary justify-center rounded-lg px-4 bg-clip-padding text-body-2-medium font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:ring-offset-1 focus-visible:ring focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-error aria-invalid:ring aria-invalid:ring-error [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-white hover:bg-primary-500 disabled:text-grey-200 disabled:bg-main-300 active:bg-primary-700",
        outline:
          "border border-primary text-primary hover:bg-primary-500 hover:border-none hover:text-white active:bg-primary-700 active:border-none active:text-white focus-visible:border-none focus-visible:bg-primary focus-visible:text-white disabled:border-main-300 disabled:text-main-300",
        secondary:
          "bg-main text-white hover:bg-main-500 active:bg-main-400 disabled:bg-main-300 disabled:text-grey-200",
        ghost:
          "text-primary hover:bg-main-100 active:bg-main-300 disabled:text-grey-200",
        error:
          "bg-error text-error hover:bg-error focus-visible:border-error focus-visible:ring-error",
        link: "text-primary! underline-offset-2 hover:underline focus-visible:underline focus-visible:ring-offset-0 focus-visible:ring-0 active:ring-offset-0 active:ring-0 active:text-primary-500! px-0",
      },
      size: {
        default: "h-12 gap-1.5",
        sm: "h-8 gap-1 rounded-[min(var(--radius-md),12px)]",
        md: "h-10 gap-1.5",
        lg: "h-16 gap-1.5",
        xl: "h-20 gap-1.5",
        "icon-sm": "size-8 rounded-[min(var(--radius-md),12px)] p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
