import { PageTransition } from "@/components/layout/PageTransition";
import { Card } from "@/components/ui/Card";

export default function Final() {
  return (
    <PageTransition>
      <div className="flex flex-col items-center mb-6 text-center mt-2">
        <h1 className="font-handwriting text-[2.75rem] text-deep-blue mb-2">A Final Note</h1>
      </div>

      <Card className="relative overflow-hidden bg-[#fcf9f2] pt-10 pb-12 px-8 shadow-md rounded-sm border-none mb-10 mx-2">
        {/* Notebook lines */}
        <div className="absolute inset-0 pointer-events-none z-0" style={{
          backgroundImage: "repeating-linear-gradient(transparent, transparent 31px, #d1d5db 31px, #d1d5db 32px)",
          backgroundPositionY: "36px"
        }} />
        
        {/* Vertical Red line */}
        <div className="absolute left-6 top-0 bottom-0 w-[1px] bg-red-300/60 z-0" />
        <div className="absolute left-7 top-0 bottom-0 w-[1px] bg-red-300/60 z-0" />
        
        <div className="relative z-10 font-handwriting text-[20px] text-deep-blue space-y-[9px] leading-[32px] pl-4">
        <p>Bae,</p>

<p>I made this because I wanted you<br/>
to know the truth about how<br/>
important you really are to me.</p>

<p>Not because I expect this website<br/>
to fix everything between us.</p>

<p>And not because I want to pressure<br/>
you into changing your decision.</p>

<p>I just didn't want my mistakes,<br/>
my stupid behavior, and the way I<br/>
sometimes failed to show my feelings<br/>
to be the only version of me<br/>
that you remember.</p>

<p>The truth is actually very simple.</p>

<p>I cared about you more than<br/>
I knew how to express.</p>

<p>Even when I acted like I didn't,<br/>
you were always someone incredibly<br/>
important to me.</p>

<p>You became a part of my life,<br/>
my thoughts, my days, and so many<br/>
memories that I will always cherish.</p>

<p>I know I made mistakes.<br/>
I know saying sorry cannot erase<br/>
everything that happened.</p>

<p>But I wanted you to know that<br/>
what I felt for you was real.</p>

<p>And no matter what happens now,<br/>
I will always be grateful that<br/>
our paths crossed.</p>

<p>Whatever you decide, Bae,<br/>
I will respect it.</p>

<p>You will always have a special<br/>
place in my heart.</p>

<p>Thank you for being part of<br/>
my life, Albina.</p>

<p>Always. 💙  -Your Bunny</p>
        </div>
      </Card>
    </PageTransition>
  );
}
