"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";

export interface CardProps extends HTMLMotionProps<"div"> {
  isInteractive?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, isInteractive, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        whileHover={isInteractive ? { y: -4, scale: 1.01 } : {}}
        whileTap={isInteractive ? { scale: 0.98 } : {}}
        className={cn(
          "rounded-3xl bg-white/80 p-6 shadow-sm backdrop-blur-sm border border-white/40",
          isInteractive && "cursor-pointer",
          className
        )}
        {...props}
      />
    );
  }
);
Card.displayName = "Card";

export { Card };
