"use client";

import { PageTransition } from "@/components/layout/PageTransition";
import { Card } from "@/components/ui/Card";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function SimpleThings() {
  const things = [
    { icon: "💬", title: "Random chats" },
    { icon: "🎮", title: "Playing Ludo" },
    { icon: "📱", title: "Sharing reels" },
    { icon: "👻", title: "The snaps" },
    { icon: "📞", title: "The calls" },
    { icon: "🎤", title: "Voice notes" },
    { icon: "📝", title: "Just updating" },
    { icon: "🫂", title: "The comfort" },
    { icon: "⏳", title: "Your time" }
  ];

  return (
    <PageTransition>
      <div className="flex flex-col items-center mb-10 text-center mt-2">
        <h1 className="font-handwriting text-[2.75rem] text-deep-blue mb-2">Things I Miss the most.</h1>
        <p className="text-gray-blue text-sm">It was never about big things 💙</p>
      </div>

      <div className="grid grid-cols-3 gap-3 px-3 w-full max-w-sm mx-auto mb-10">
        {things.map((item, index) => (
          <Card key={index} className="aspect-square flex flex-col items-center justify-center p-2 rounded-[18px] shadow-sm border-none bg-white">
            <span className="text-3xl mb-2">{item.icon}</span>
            <span className="text-[10px] text-center font-semibold text-deep-blue leading-tight px-1">
              {item.title}
            </span>
          </Card>
        ))}
      </div>

      <div className="flex justify-center">
         <motion.div 
           animate={{ y: [0, -5, 0] }} 
           transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
           className="flex gap-2"
         >
           <Heart className="text-sky-blue fill-sky-blue w-6 h-6 opacity-60" />
           <Heart className="text-light-blue fill-light-blue w-4 h-4 opacity-80 mt-2" />
           <Heart className="text-soft-blue fill-soft-blue w-5 h-5 opacity-40 mt-1" />
         </motion.div>
      </div>
    </PageTransition>
  );
}
