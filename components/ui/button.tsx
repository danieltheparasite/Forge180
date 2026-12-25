import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "press bevel inline-flex select-none items-center justify-center gap-2 whitespace-nowrap font-pixel font-medium tracking-wide transition-[filter] duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "hover:brightness-110",
        accent: "!bg-accent !text-accent-foreground hover:brightness-110 dark:shadow-[0_0_0_1px_hsl(var(--accent)/.7),0_0_18px_-6px_hsl(var(--accent)/.8)]",
        outline: "!bg-transparent hover:!bg-muted/60",
        ghost: "!bg-transparent !shadow-none hover:!bg-muted/70",
        danger: "!bg-rec !text-white hover:brightness-110",
      },
      size: { default: "h-10 px-5 text-[15px]", sm: "h-8 px-3 text-[13px]", lg: "h-12 px-7 text-[17px]", icon: "h-9 w-9" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, ...props }, ref) => (
  <button ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
));
Button.displayName = "Button";

export { Button, buttonVariants };
