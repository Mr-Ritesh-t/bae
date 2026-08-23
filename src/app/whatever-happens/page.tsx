import { PageTransition } from "@/components/layout/PageTransition";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function WhateverHappens() {
  return (
    <PageTransition>
      {/* Night Sky Background */}
      <div className="fixed inset-0 bg-[#1A1A2E] z-[-1]" />
      
      {/* Stars and Moon */}
      <div className="absolute top-12 left-10 text-4xl">🌙</div>
      <div className="absolute top-20 right-16 text-white/50 text-xl">✨</div>
      <div className="absolute top-40 left-1/2 text-white/30 text-sm">✨</div>
      <div className="absolute bottom-1/3 left-10 text-white/40 text-lg">✨</div>
      <div className="absolute top-1/3 right-8 text-white/60 text-sm">✨</div>

      <div className="flex flex-col items-center min-h-[80vh] justify-center px-6 relative z-10">
        <h1 className="font-handwriting text-5xl text-white mb-2 leading-tight text-center">Whatever Happens</h1>
        <p className="text-[#A0AEC0] text-[15px] mb-16">This is for you...</p>

        {/* Envelope Graphic */}
        <div className="relative mb-6">
          <div className="w-[200px] h-[140px] bg-white rounded-xl shadow-lg relative flex items-center justify-center overflow-hidden">
             {/* Envelope Flap Lines */}
             <div className="absolute top-0 left-0 w-full h-full border-t-[70px] border-l-[100px] border-r-[100px] border-b-[70px] border-t-[#F3F4F6] border-l-white border-r-white border-b-white z-10 drop-shadow-sm" />
             <div className="absolute z-20 shadow-md bg-white rounded-full p-2 top-[55px]">
                <div className="w-8 h-8 bg-soft-pink rounded-full flex items-center justify-center">
                   <span className="text-white text-lg">♡</span>
                </div>
             </div>
          </div>
        </div>

        <p className="text-[#A0AEC0] font-medium text-sm mb-12">A Final Note For My Bae</p>

        <Link href="/final" className="w-full max-w-[240px]">
          <Button size="lg" className="w-full bg-sky-blue hover:bg-sky-blue/90 text-white border-none shadow-lg py-6 rounded-[20px] font-medium tracking-wide">
            Open Note
          </Button>
        </Link>
      </div>
    </PageTransition>
  );
}
