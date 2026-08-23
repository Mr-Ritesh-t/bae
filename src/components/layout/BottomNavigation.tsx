"use client";

import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const PAGE_DETAILS = [
  { path: "/", title: "Hey, Albina" },
  { path: "/what-happened", title: "What Happened" },
  { path: "/understand", title: "Understand" },
  { path: "/sorry", title: "I'm Sorry" },
  { path: "/how-we-started", title: "How We Started" },
  { path: "/importance", title: "Important" },
  { path: "/long-distance", title: "Long Distance" },
  { path: "/love-about-you", title: "Things I Love" },
  { path: "/memories", title: "Our Memories" },
  { path: "/more-memories", title: "More Memories" },
  { path: "/never-said", title: "Never Said" },
  { path: "/simple-things", title: "Simple Things" },
  { path: "/whatever-happens", title: "Whatever Happens" },
  { path: "/final", title: "A Final Note" },
];

export function BottomNavigation() {
  const pathname = usePathname();
  const router = useRouter();

  const currentIndex = PAGE_DETAILS.findIndex(p => p.path === pathname);
  
  // Don't show on home page, whatever-happens (has its own button), and final
  if (currentIndex <= 0 || pathname === "/whatever-happens" || pathname === "/final") {
    return null;
  }

  const prevPage = currentIndex > 0 ? PAGE_DETAILS[currentIndex - 1] : null;
  const nextPage = currentIndex < PAGE_DETAILS.length - 1 ? PAGE_DETAILS[currentIndex + 1] : null;

  return (
    <div className="mt-auto w-full p-4 pb-6 flex gap-3 max-w-md mx-auto items-center justify-between">
      {prevPage ? (
        <Button 
          variant="outline" 
          onClick={() => router.push(prevPage.path)} 
          className="flex-1 bg-white/70 backdrop-blur-md border border-white/50 text-gray-blue shadow-sm hover:bg-white transition-all rounded-full py-5 flex justify-center gap-1 overflow-hidden"
        >
          <ChevronLeft className="w-4 h-4 shrink-0" />
          <span className="text-xs font-semibold truncate max-w-[80px]">{prevPage.title}</span>
        </Button>
      ) : (
        <div className="flex-1" />
      )}

      {nextPage ? (
        <Button 
          onClick={() => router.push(nextPage.path)} 
          className="flex-1 bg-gradient-to-r from-sky-blue to-[#6EBAE8] hover:from-[#6EBAE8] hover:to-sky-blue text-white shadow-md border-none transition-all rounded-full py-5 flex justify-center gap-1 overflow-hidden"
        >
          <span className="text-xs font-semibold truncate max-w-[80px]">{nextPage.title}</span>
          <ChevronRight className="w-4 h-4 shrink-0" />
        </Button>
      ) : (
        <div className="flex-1" />
      )}
    </div>
  );
}
