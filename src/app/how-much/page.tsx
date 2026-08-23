"use client";

import { PageTransition } from "@/components/layout/PageTransition";
import { Card } from "@/components/ui/Card";
import { Heart } from "lucide-react";
import { motion } from "framer-motion";

export default function HowMuch() {
  return (
    <PageTransition>
      <div className="flex flex-col items-center mb-6 text-center">
        <h1 className="font-handwriting text-5xl text-deep-blue mb-2">How Much I Love You</h1>
      </div>

      <Card className="relative overflow-hidden bg-white/90 p-8 shadow-lg rounded-2xl mb-12">
        <div className="font-handwriting text-2xl text-deep-blue space-y-4 leading-relaxed text-center">
          <p>I wish there was a number big enough to show how much I care about you.</p>
          <p>But until then...</p>
          <p className="pt-2">I love your smile.</p>
          <p>I love your voice.</p>
          <p>I love your personality.</p>
          <p>I love the way you care.</p>
          <p>I love your stupid jokes.</p>
          <p>I love everything that makes you, you.</p>
          <p className="pt-4 text-3xl text-sky-blue">I love you, Albina. 💙</p>
          <p className="pt-4 text-gray-blue text-xl">More than words.</p>
          <p className="text-gray-blue text-xl">More than distance.</p>
          <p className="text-gray-blue text-xl">More than you know.</p>
        </div>
      </Card>

      <div className="flex justify-center pb-8">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Heart className="w-16 h-16 text-sky-blue fill-sky-blue drop-shadow-md" />
        </motion.div>
      </div>
    </PageTransition>
  );
}
