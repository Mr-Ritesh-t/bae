import { PageTransition } from "@/components/layout/PageTransition";
import { Card } from "@/components/ui/Card";

export default function Sorry() {
  return (
    <PageTransition>
      <div className="flex flex-col items-center mb-6 text-center mt-2">
        <h1 className="font-handwriting text-[2.75rem] text-deep-blue mb-2">I'm Sorry</h1>
      </div>

      <div className="relative px-2">
        {/* Blue Tape */}
        <div className="absolute -top-3 right-6 w-16 h-6 bg-sky-blue/80 -rotate-3 shadow-sm z-20" />
        
        <Card className="relative overflow-hidden bg-[#fcf9f2] pt-10 pb-12 px-10 shadow-md rounded-sm border-none">
          {/* Notebook lines */}
          <div className="absolute inset-0 pointer-events-none z-0" style={{
            backgroundImage: "repeating-linear-gradient(transparent, transparent 31px, #d1d5db 31px, #d1d5db 32px)",
            backgroundPositionY: "36px"
          }} />
          
          {/* Vertical Red line */}
          <div className="absolute left-8 top-0 bottom-0 w-[1px] bg-red-300/60 z-0" />
          <div className="absolute left-9 top-0 bottom-0 w-[1px] bg-red-300/60 z-0" />

          {/* Binder holes */}
          <div className="absolute left-2 top-0 bottom-0 flex flex-col justify-between py-12 z-10">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="w-4 h-4 rounded-full bg-[#F8FCFF] shadow-inner border border-gray-200" />
            ))}
          </div>
          
          <div className="relative z-10 font-handwriting text-[22px] text-deep-blue space-y-[9px] leading-[32px] pl-4">
            <p>Bae,</p>
            <p>I'm sorry for the times<br/>I misunderstood you.</p>
            <p>I'm sorry for not listening<br/>properly.</p>
            <p>I'm sorry for making<br/>assumptions.</p>
            <p>I'm sorry for my attitude,<br/>my ego, and my words.</p>
            <p>I'm sorry for hurting you,<br/>even when I never wanted to.</p>
            <p>I'm sorry for not showing up<br/>for you the way you deserved.</p>
            <p>This apology is from my heart,<br/>not just because I want you<br/>back, but because I know<br/>I was wrong.</p>
            <p>I'm really, really sorry. 💙</p>
          </div>
        </Card>
      </div>
    </PageTransition>
  );
}
