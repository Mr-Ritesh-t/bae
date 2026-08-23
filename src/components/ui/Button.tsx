"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";

export interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "default" | "sm" | "lg" | "icon";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "default", ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-full font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
          {
            "bg-sky-blue text-white shadow-md hover:bg-sky-blue/90": variant === "primary",
            "bg-soft-blue text-deep-blue hover:bg-light-blue": variant === "secondary",
            "border-2 border-sky-blue text-sky-blue hover:bg-soft-blue": variant === "outline",
            "hover:bg-soft-blue text-gray-blue": variant === "ghost",
            "h-12 px-8 py-3 text-lg": size === "lg",
            "h-10 px-4 py-2": size === "default",
            "h-8 rounded-full px-3 text-sm": size === "sm",
            "h-10 w-10": size === "icon",
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
