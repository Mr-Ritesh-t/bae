import { PageTransition } from "@/components/layout/PageTransition";
import { Timeline, TimelineItem } from "@/components/ui/Timeline";

export default function WhatHappened() {
  return (
    <PageTransition>
      <div className="flex flex-col items-center mb-10 text-center mt-2">
        <h1 className="font-handwriting text-[2.75rem] text-deep-blue mb-2">What Happened</h1>
        <p className="text-gray-blue text-sm">The last few months in our story 💙</p>
      </div>

      <div className="flex-1 overflow-y-auto px-4 w-full max-w-sm mx-auto">
        <Timeline>
          <TimelineItem 
            icon={<span className="text-2xl">💔</span>}
            title={<span className="text-[15px] leading-tight block">We started fighting<br/>more often.</span>}
          />
          <TimelineItem 
            icon={<span className="text-2xl">💬</span>}
            title={<span className="text-[15px] leading-tight block">Misunderstandings<br/>became bigger.</span>}
          />
          <TimelineItem 
            icon={<span className="text-2xl">😔</span>}
            title={<span className="text-[15px] leading-tight block">I reacted, you got hurt.<br/>It kept repeating.</span>}
          />
          <TimelineItem 
            icon={<span className="text-2xl">☁️</span>}
            title={<span className="text-[15px] leading-tight block">You got tired.<br/>Maybe I did too.</span>}
          />
          <TimelineItem 
            icon={<span className="text-2xl">🫂</span>}
            title={<span className="text-[15px] leading-tight block">You felt I don't<br/>understand you.</span>}
          />
          <TimelineItem 
            icon={<span className="text-2xl">❤️</span>}
            title={<span className="text-[15px] leading-tight text-deep-blue italic mt-1 block">And now... you don't want<br/>to continue this anymore.</span>}
            isLast
          />
        </Timeline>
      </div>
    </PageTransition>
  );
}
