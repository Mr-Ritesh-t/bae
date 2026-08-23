"use client";

import { PageTransition } from "@/components/layout/PageTransition";
import { Card } from "@/components/ui/Card";
import { MapPin, Navigation, Calendar, Heart } from "lucide-react";
import { motion } from "framer-motion";
import { Polaroid } from "@/components/ui/Polaroid";

export default function LongDistance() {
  return (
    <PageTransition>
      <div className="flex flex-col items-center mb-6 text-center mt-2">
        <h1 className="font-handwriting text-[2.75rem] text-deep-blue mb-2">Long Distance</h1>
        <p className="text-gray-blue text-sm">So far, yet so close 💙</p>
      </div>

      <div className="relative w-full h-[180px] mb-8 mt-2">
        {/* The Path */}
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 300 150">
          <motion.path
            d="M 50,60 Q 150,160 260,70"
            fill="transparent"
            stroke="#BDE7FF"
            strokeWidth="3"
            strokeDasharray="6 6"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
        </svg>

        {/* Pune */}
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5 }}
          className="absolute left-6 top-8 flex flex-col items-center"
        >
          <div className="w-10 h-10 bg-[#4F95D1] rounded-full flex items-center justify-center shadow-lg mb-1 relative border-2 border-white">
            <MapPin className="text-white w-5 h-5 fill-white" />
            <div className="absolute -bottom-1 w-2 h-2 bg-[#4F95D1] rotate-45" />
          </div>
          <span className="font-handwriting text-[22px] text-deep-blue leading-tight mt-1">You</span>
          <span className="text-[13px] text-gray-blue font-medium leading-tight">Pune</span>
        </motion.div>

        {/* Albina */}
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute right-6 top-10 flex flex-col items-center"
        >
          <div className="w-10 h-10 bg-[#FF6B6B] rounded-full flex items-center justify-center shadow-lg mb-1 relative border-2 border-white">
            <MapPin className="text-white w-5 h-5 fill-white" />
            <div className="absolute -bottom-1 w-2 h-2 bg-[#FF6B6B] rotate-45" />
          </div>
          <span className="font-handwriting text-[22px] text-deep-blue leading-tight mt-1">Albina</span>
          <span className="text-[13px] text-gray-blue font-medium leading-tight text-center">Bongaigaon</span>
        </motion.div>
      </div>

      <div className="space-y-3 mb-10 px-2">
        <Card className="flex items-center gap-5 p-4 py-4 rounded-[20px] shadow-sm border-none bg-white">
          <div className="bg-soft-blue w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
             <Navigation className="text-[#4F95D1] w-6 h-6" />
          </div>
          <div>
            <p className="text-[11px] text-gray-blue uppercase tracking-widest font-semibold mb-1">Distance</p>
            <p className="text-deep-blue font-bold text-[15px]">~2,328 km</p>
          </div>
        </Card>
        
        <Card className="flex items-center gap-5 p-4 py-4 rounded-[20px] shadow-sm border-none bg-white">
          <div className="bg-soft-blue w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
             <Calendar className="text-[#4F95D1] w-6 h-6" />
          </div>
          <div>
            <p className="text-[11px] text-gray-blue uppercase tracking-widest font-semibold mb-1">Days Together</p>
            <p className="text-deep-blue font-bold text-[15px]">3 Years</p>
          </div>
        </Card>

        <Card className="flex items-center gap-5 p-4 py-4 rounded-[20px] shadow-sm border-none bg-[#FFF5F8]">
          <div className="bg-white/50 w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
             <Heart className="text-[#FF9A9A] w-6 h-6" />
          </div>
          <div>
            <p className="text-[11px] text-[#FF9A9A] uppercase tracking-widest font-semibold mb-1">Importance</p>
            <p className="text-deep-blue font-bold text-[15px]">Impossible to measure <span className="text-[#FF9A9A]">♡</span></p>
          </div>
        </Card>
      </div>

      <div className="flex justify-center -space-x-2 mt-4 px-4 overflow-hidden py-4">
        <Polaroid 
          rotation={-5} 
          className="shadow-sm border-none bg-white p-2 pb-6 max-w-[110px]" 
          imageSrc="/images/2.jpeg" 
        />
        <Polaroid 
          rotation={2} 
          className="shadow-md border-none bg-white p-2 pb-6 max-w-[110px] z-10" 
          imageSrc="/images/11.jpeg" 
        />
        <Polaroid 
          rotation={8} 
          className="shadow-sm border-none bg-white p-2 pb-6 max-w-[110px]" 
          imageSrc="/images/1.jpeg" 
        />
      </div>
    </PageTransition>
  );
}
