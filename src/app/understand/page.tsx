"use client";

import { PageTransition } from "@/components/layout/PageTransition";
import { Card } from "@/components/ui/Card";
import { motion, Variants } from "framer-motion";

export default function Understand() {
  const understandings = [
    {
      emoji: "👂",
      text: "You needed to be heard, not questioned.",
    },
    {
      emoji: "🌪️",
      text: "My fear sometimes became pressure.",
    },
    {
      emoji: "🧠",
      text: "I reacted before truly understanding.",
    },
    {
      emoji: "🌧️",
      text: "You were going through things I didn't see.",
    },
    {
      emoji: "🕊️",
      text: "Love isn't about holding on too tight.",
    },
    {
      emoji: "✨",
      text: "I failed to show how much you meant to me.",
    },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <PageTransition>
      <div className="flex flex-col items-center mb-10 text-center mt-2 px-4">
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="font-handwriting text-[3rem] text-deep-blue mb-1 leading-none"
        >
          Things I Understand
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-blue text-sm opacity-80"
        >
          What I wish I realized earlier...
        </motion.p>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="flex flex-col gap-4 px-4 w-full max-w-md mx-auto"
      >
        {understandings.map((item, index) => (
          <motion.div key={index} variants={itemVariants}>
            <Card className="flex items-center gap-4 py-3.5 px-4 bg-white/90 backdrop-blur-md rounded-2xl shadow-sm border border-white/50 relative overflow-hidden group">
              {/* Soft decorative blob in the card */}
              <div className="absolute -right-4 -top-4 w-16 h-16 bg-sky-blue/5 rounded-full blur-xl group-hover:bg-sky-blue/10 transition-colors" />
              
              <div className="w-12 h-12 flex items-center justify-center shrink-0 bg-gradient-to-br from-[#E0F7FA] to-[#F5AFC4]/30 rounded-full shadow-inner border border-white">
                <span className="text-2xl drop-shadow-sm">{item.emoji}</span>
              </div>
              
              <p className="text-deep-blue font-medium text-[14.5px] leading-snug flex-1 relative z-10">
                {item.text}
              </p>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </PageTransition>
  );
}
