import { PageTransition } from "@/components/layout/PageTransition";
import { Card } from "@/components/ui/Card";
import { Heart } from "lucide-react";

export default function LoveAboutYou() {
  const things = [
    {
      icon: <span className="text-xl">🌸</span>,
      bg: "bg-[#FFF5F8]",
      text: "You are so beautiful, inside and out."
    },
    {
      icon: <span className="text-xl">☁️</span>,
      bg: "bg-soft-blue",
      text: "You like simple things & that's what I love."
    },
    {
      icon: <span className="text-xl">😁</span>,
      bg: "bg-[#FFF9E5]",
      text: "You call me dumb and still stay with me 😂"
    },
    {
      icon: <span className="text-xl">💬</span>,
      bg: "bg-[#F0F4F8]",
      text: "Your laugh, your talks, your random texts."
    },
    {
      icon: <span className="text-xl">❤️</span>,
      bg: "bg-[#FFF5F8]",
      text: "You exist in my life, and that's enough."
    }
  ];

  return (
    <PageTransition>
      <div className="flex flex-col items-center mb-8 text-center mt-2">
        <h1 className="font-handwriting text-[2.75rem] text-deep-blue mb-2 leading-tight px-4">Things I Love About You</h1>
        <p className="text-gray-blue text-sm">Some of the many things 💙</p>
      </div>

      <div className="flex flex-col gap-3 mb-10 px-2">
        {things.map((item, index) => (
          <Card key={index} className="flex gap-4 p-4 py-4 rounded-2xl shadow-sm border-none bg-white items-center">
            <div className={`w-10 h-10 rounded-full ${item.bg} flex items-center justify-center shrink-0`}>
              {item.icon}
            </div>
            <p className="font-medium text-deep-blue leading-tight text-[15px] pr-2">{item.text}</p>
          </Card>
        ))}
      </div>

      <div className="bg-light-blue/50 rounded-2xl p-5 mb-4 relative mx-2">
        <p className="text-deep-blue font-medium text-[15px] leading-relaxed pr-6">
          You don't need to be perfect. You just being you is enough.
        </p>
        <Heart className="text-sky-blue fill-sky-blue w-6 h-6 absolute bottom-4 right-4" strokeWidth={1} />
      </div>
    </PageTransition>
  );
}
