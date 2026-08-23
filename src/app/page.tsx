import { Polaroid } from "@/components/ui/Polaroid";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { AnimatedBackground } from "@/components/layout/AnimatedBackground";
import { Heart } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen pt-20 pb-12 text-center relative z-10">
      <AnimatedBackground />
      
      <div className="flex-1 flex flex-col justify-start w-full px-8">
        <h1 className="font-handwriting text-5xl text-deep-blue mb-8 mt-4 flex items-center justify-center gap-2">
          Hey, Albina <Heart className="w-6 h-6 text-sky-blue" strokeWidth={1.5} />
        </h1>

        <div className="space-y-6 text-deep-blue text-[23px] max-w-[280px] mx-auto font-medium leading-relaxed font-handwriting text-xl">
          <p>I don't know if you'll ever<br/>see me the same way again.</p>
          <p>But there are things about us,<br/>about you, and about me that<br/>I never explained properly.</p>
          <p>So I made this little place.<br/>Just for you.</p>
          <p className="pt-2 text-right opacity-80">- Bunny 🐰</p>
        </div>
        
        <div className="flex justify-center mt-6">
           <Heart className="w-8 h-8 text-sky-blue" strokeWidth={1} />
        </div>
      </div>

      <div className="relative w-full h-40 flex items-center justify-center mt-auto mb-10">
        {/* Clothesline String */}
        <div className="absolute top-6 left-0 right-0 h-[2px] bg-[#d5a57e] z-0 opacity-80" />
        
        {/* Polaroids with pegs */}
        <div className="flex justify-center -space-x-4 w-full px-2 relative z-10">
          <div className="relative flex flex-col items-center -mt-2">
            <div className="w-2 h-6 bg-[#b68860] rounded-sm absolute -top-4 z-20 shadow-sm" />
            <Polaroid rotation={-5} className="shadow-md scale-90 -rotate-6" imageSrc="/images/3.jpeg" />
          </div>
          <div className="relative flex flex-col items-center mt-4 z-10">
            <div className="w-2 h-6 bg-[#b68860] rounded-sm absolute -top-4 z-20 shadow-sm" />
            <Polaroid rotation={2} className="shadow-lg scale-95" imageSrc="/images/16.jpeg" />
          </div>
          <div className="relative flex flex-col items-center -mt-1">
            <div className="w-2 h-6 bg-[#b68860] rounded-sm absolute -top-4 z-20 shadow-sm" />
            <Polaroid rotation={8} className="shadow-md scale-90 rotate-6" imageSrc="/images/8.jpeg" />
          </div>
        </div>
      </div>

      <Link href="/what-happened" className="mb-4">
        <Button size="lg" className="shadow-lg font-medium tracking-wide bg-sky-blue text-white w-64 hover:bg-sky-blue/90 border-none">
          Okay, let's read <span className="ml-2">→</span>
        </Button>
      </Link>
    </div>
  );
}
