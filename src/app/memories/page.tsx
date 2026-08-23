import { PageTransition } from "@/components/layout/PageTransition";
import { Polaroid } from "@/components/ui/Polaroid";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function Memories() {
  return (
    <PageTransition>
      <div className="flex flex-col items-center mb-6 text-center mt-2">
        <h1 className="font-handwriting text-[2.75rem] text-deep-blue mb-2">Our Memories</h1>
        <p className="text-gray-blue text-sm">Some of the best days 💙</p>
      </div>

      <div className="relative w-full h-[600px] flex justify-center mt-8">
        <Polaroid 
          rotation={-12} 
          className="absolute top-0 left-4 z-10 shadow-md scale-95" 
          imageSrc="/images/5.jpeg" 
        />
        <Polaroid 
          rotation={8} 
          className="absolute top-16 right-4 z-20 shadow-lg" 
          imageSrc="/images/12.jpeg" 
        />
        <Polaroid 
          rotation={-5} 
          className="absolute top-44 left-8 z-30 shadow-xl scale-105" 
          imageSrc="/images/11.jpeg" 
        />
        <Polaroid 
          rotation={15} 
          className="absolute top-72 right-8 z-40 shadow-lg scale-95" 
          imageSrc="/images/4.jpeg" 
        />
        <Polaroid 
          rotation={-8} 
          className="absolute top-[340px] left-12 z-50 shadow-xl" 
          imageSrc="/images/18.jpeg" 
        />
      </div>

     
    </PageTransition>
  );
}
