"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface TimelineItemProps {
  icon: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  isLast?: boolean;
}

export function TimelineItem({ icon, title, description, isLast }: TimelineItemProps) {
  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <motion.div 
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-2xl z-10 border border-soft-blue shrink-0"
        >
          {icon}
        </motion.div>
        {!isLast && (
          <div className="w-0 h-full min-h-[40px] border-l-2 border-dashed border-sky-blue/40 my-2" />
        )}
      </div>
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="pt-2 pb-8 flex-1"
      >
        <div className="font-medium text-lg text-deep-blue mb-1">{title}</div>
        {description && <div className="text-gray-blue text-sm">{description}</div>}
      </motion.div>
    </div>
  );
}

export function Timeline({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <div className={cn("py-4", className)}>
      {children}
    </div>
  );
}
