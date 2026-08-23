"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export interface PolaroidProps {
  imageSrc?: string;
  caption?: string;
  rotation?: number;
  className?: string;
}

export function Polaroid({ imageSrc, caption, rotation = 0, className }: PolaroidProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
      initial={{ rotate: rotation }}
      animate={{ rotate: rotation }}
      className={cn(
        "bg-white p-3 pb-8 shadow-md border border-gray-100 flex flex-col items-center max-w-[200px]",
        className
      )}
    >
      <div className="w-full aspect-square bg-soft-blue relative overflow-hidden mb-3 flex items-center justify-center">
        {imageSrc ? (
          <img src={imageSrc} alt={caption || "Memory"} className="object-cover w-full h-full" />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-light-blue to-sky-blue opacity-50" />
        )}
      </div>
      {caption && (
        <p className="font-handwriting text-xl text-deep-blue text-center leading-tight">
          {caption}
        </p>
      )}
    </motion.div>
  );
}
