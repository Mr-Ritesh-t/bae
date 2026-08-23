import { PageTransition } from "@/components/layout/PageTransition";
import { Timeline, TimelineItem } from "@/components/ui/Timeline";

export default function HowWeStarted() {
  return (
    <PageTransition>
      <div className="flex flex-col items-center mb-10 text-center mt-2">
        <h1 className="font-handwriting text-[2.75rem] text-deep-blue mb-2">How We Started</h1>
        <p className="text-gray-blue text-sm">Our 3 year old story 💙</p>
      </div>

      <div className="flex-1 overflow-y-auto px-4 w-full max-w-sm mx-auto">
        <Timeline>
          <TimelineItem 
            icon={<span className="text-2xl">👻</span>}
            title={<span className="text-[15px] leading-tight block">Two strangers<br/>met on Snapchat.</span>}
            description={<span className="text-xs font-semibold text-sky-blue mt-1 block tracking-wider uppercase">Aug 8, 2023</span>}
          />
          <TimelineItem 
            icon={<span className="text-2xl">💬</span>}
            title={<span className="text-[15px] leading-tight block">Random conversations<br/>became important.</span>}
          />
          <TimelineItem 
            icon={<span className="text-2xl">❤️</span>}
            title={<span className="text-[15px] leading-tight block">We became<br/>something more.</span>}
          />
          <TimelineItem 
            icon={<span className="text-2xl">📍</span>}
            title={<span className="text-[15px] leading-tight block">Distance became a<br/>part of our story.</span>}
          />
          <TimelineItem 
            icon={<span className="text-2xl">🫂</span>}
            title={<span className="text-[15px] leading-tight text-deep-blue italic mt-1 block">And somehow, after<br/>all this time, you still<br/>matter so much to me.</span>}
            isLast
          />
        </Timeline>
      </div>
      
      <div className="flex justify-center mt-4">
        <span className="text-3xl text-sky-blue opacity-50">♡</span>
      </div>
    </PageTransition>
  );
}
