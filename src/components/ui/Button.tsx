import { forwardRef } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

interface ButtonProps {
  variant?: Variant;
  size?: Size;
  as?: "button" | "a";
  href?: string;
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
  onClick?: () => void;
  [key: string]: any;
}

const variants: Record<Variant, string> = {
  primary: "bg-accent text-white hover:bg-accent/90 shadow-lg shadow-accent/20",
  secondary: "bg-white text-navy border border-charcoal/20 hover:bg-charcoal/5",
  outline: "border border-accent text-accent hover:bg-accent hover:text-white",
  ghost: "text-slate hover:bg-charcoal/5",
};

const sizes: Record<Size, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

const Button = forwardRef<any, ButtonProps>(
  ({ as = "button", variant = "primary", size = "md", disabled, className, children, href, ...props }, ref) => {
    const Tag = as === "a" ? "a" : "button";
    return (
      <Tag
        ref={ref}
        disabled={disabled}
        href={as === "a" ? href : undefined}
        className={cn(
          "inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none",
          variants[variant as Variant],
          sizes[size as Size],
          className,
        )}
        {...props}
      >
        {children}
      </Tag>
    );
  },
);

Button.displayName = "Button";

export { Button };
