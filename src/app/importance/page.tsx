"use client";

import { PageTransition } from "@/components/layout/PageTransition";
import { Heart } from "lucide-react";
import { motion, Variants } from "framer-motion";

export default function Importance() {
  const reasons = [
    "You became a beautiful part of my everyday life.",
    "You became the person I always wanted to tell things to.",
    "Even from far away, you felt incredibly close.",
    "You stayed in my thoughts more than you probably know.",
    "You became someone I genuinely care about, deeply."
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 200, damping: 20 } }
  };

  return (
    <PageTransition>
      <div className="flex flex-col items-center mb-6 text-center mt-2 px-4">
        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-handwriting text-[3.25rem] text-deep-blue mb-0 leading-tight"
        >
          You Are So Important
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-blue text-sm opacity-80"
        >
          More than you probably know 💙
        </motion.p>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="w-full max-w-sm mx-auto rounded-[24px] overflow-hidden mb-10 shadow-lg relative"
      >
         <img 
            src="/images/16.jpeg" 
            alt="Daisies and blue sky" 
            className="w-full h-full object-cover "
         />
         {/* Inner glowing shadow overlay */}
         <div className="absolute inset-0 ring-1 ring-inset ring-white/20 rounded-[24px]" />
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="flex flex-col gap-6 mb-12 px-4 max-w-sm mx-auto w-full"
      >
        {reasons.map((text, index) => (
          <motion.div key={index} variants={itemVariants} className="flex items-start gap-4 group">
            <div className="w-8 h-8 flex items-center justify-center shrink-0 bg-sky-blue/10 rounded-full group-hover:bg-sky-blue/20 transition-colors mt-[-2px]">
              <Heart className="text-sky-blue fill-sky-blue/50 w-4 h-4 shrink-0" strokeWidth={1.5} />
            </div>
            <p className="text-deep-blue text-[15px] leading-relaxed font-medium pt-[3px] opacity-90">{text}</p>
          </motion.div>
        ))}
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="bg-gradient-to-br from-white/80 to-white/40 backdrop-blur-md border border-white/50 shadow-sm rounded-2xl p-6 mb-8 relative max-w-sm mx-auto overflow-hidden"
      >
        {/* Soft decorative glow */}
        <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-sky-blue/10 rounded-full blur-2xl pointer-events-none" />
        
        <p className="text-deep-blue font-medium text-[15.5px] leading-relaxed pr-8 relative z-10">
          Sometimes I acted like I didn't need you. But the truth is, I like you, so, so much.
        </p>
        
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-5 right-5 z-10"
        >
          <Heart className="text-sky-blue fill-sky-blue w-5 h-5 drop-shadow-sm" strokeWidth={1} />
        </motion.div>
      </motion.div>
    </PageTransition>
  );
}
