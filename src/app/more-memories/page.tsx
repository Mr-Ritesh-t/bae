"use client";

import { PageTransition } from "@/components/layout/PageTransition";
import { Heart, Play, SkipBack, SkipForward, Shuffle, Repeat, Video, MicOff, PhoneOff } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

// Custom Card Wrapper to handle tape, styling and heart icon
const MasonryCard = ({ children, tape = false, pin = false, className = "", noBg = false }: any) => (
  <div className={`relative rounded-xl overflow-hidden mb-4 break-inside-avoid shadow-sm border border-black/5 ${noBg ? '' : 'bg-white'} ${className}`}>
    {tape && (
      <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-[14px] bg-sky-blue/60 backdrop-blur-sm shadow-sm rotate-2 z-20" />
    )}
    {pin && (
      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#4A729A] rounded-full shadow-[0_2px_4px_rgba(0,0,0,0.4)] z-20">
        <div className="absolute top-[1px] left-[2px] w-1 h-1 bg-white/40 rounded-full" />
      </div>
    )}
    {children}
  </div>
);

const PhotoCard = ({ imageSrc, caption, tape = true }: any) => (
  <MasonryCard tape={tape} className="p-2 pb-8">
    <div className="rounded-lg overflow-hidden relative aspect-square bg-slate-100">
      <img src={imageSrc} alt={caption} className="w-full h-full object-cover" />
    </div>
    <p className="font-handwriting text-[17px] text-deep-blue text-center mt-3 px-1 leading-tight">{caption}</p>
    <Heart className="absolute bottom-2 right-2 text-sky-blue w-4 h-4" strokeWidth={2} />
  </MasonryCard>
);

const ChatCard = ({ chats, caption }: any) => (
  <MasonryCard tape={true} className="bg-gradient-to-b from-[#E3F2FD] to-white p-3 pb-8">
    <div className="flex flex-col gap-2 mb-3">
      {chats.map((chat: any, i: number) => (
        <div key={i} className={`px-3 py-1.5 rounded-2xl text-[11px] max-w-[85%] font-medium ${chat.isMe ? 'bg-[#3B82F6] text-white rounded-br-sm self-end' : 'bg-white text-gray-700 shadow-sm rounded-bl-sm self-start'}`}>
          {chat.text}
        </div>
      ))}
    </div>
    <p className="font-handwriting text-[17px] text-deep-blue text-center mt-2 px-1 leading-tight">{caption}</p>
    <Heart className="absolute bottom-2 right-2 text-sky-blue w-4 h-4" strokeWidth={2} />
  </MasonryCard>
);

const CallCard = ({ imageSrc, caption }: any) => (
  <MasonryCard tape={false} className="p-2 pb-8">
    <div className="rounded-lg overflow-hidden relative aspect-[4/5] bg-slate-800">
      <img src={imageSrc} alt="Call" className="w-full h-full object-cover opacity-80" />
      {/* Call UI */}
      <div className="absolute top-2 right-2 w-10 h-14 bg-black/40 rounded border border-white/20" />
      <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
        <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center"><Video className="text-white w-4 h-4" /></div>
        <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center"><MicOff className="text-white w-4 h-4" /></div>
        <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center"><PhoneOff className="text-white w-4 h-4" /></div>
      </div>
    </div>
    <p className="font-handwriting text-[17px] text-deep-blue text-center mt-3 px-1 leading-tight">{caption}</p>
    <Heart className="absolute bottom-2 right-2 text-sky-blue w-4 h-4" strokeWidth={2} />
  </MasonryCard>
);

const MusicCard = () => (
  <MasonryCard noBg className="bg-[#2A2B32] p-4 text-white">
    <div className="flex justify-between items-start mb-4">
      <div>
        <p className="text-[13px] font-semibold tracking-wide">Our Song</p>
        <p className="text-[10px] text-gray-400 mt-0.5">• Special for us 💙</p>
      </div>
      <Heart className="w-4 h-4 text-gray-400" strokeWidth={1.5} />
    </div>
    
    <div className="w-full h-1 bg-gray-600 rounded-full mb-3 relative">
      <div className="absolute top-0 left-0 h-full w-1/3 bg-white rounded-full relative">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white rounded-full shadow" />
      </div>
    </div>
    
    <div className="flex justify-between items-center px-1">
      <Shuffle className="w-3.5 h-3.5 text-gray-400" />
      <SkipBack className="w-4 h-4 text-white fill-white" />
      <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center pl-0.5">
        <Play className="w-4 h-4 text-black fill-black" />
      </div>
      <SkipForward className="w-4 h-4 text-white fill-white" />
      <Repeat className="w-3.5 h-3.5 text-gray-400" />
    </div>
  </MasonryCard>
);

const StickyNoteCard = ({ text }: any) => (
  <MasonryCard pin={true} noBg className="bg-[#F8F1E4] p-5 pt-8 shadow-md relative">
    {/* Texture lines */}
    <div className="absolute inset-0 pointer-events-none opacity-20" style={{
      backgroundImage: "repeating-linear-gradient(transparent, transparent 19px, #000 19px, #000 20px)",
      backgroundPositionY: "36px"
    }} />
    <p className="font-handwriting text-[17px] text-deep-blue leading-[24px] relative z-10">{text}</p>
    <div className="absolute bottom-3 right-3 flex flex-col gap-1 items-end">
       <Heart className="text-sky-blue w-4 h-4" strokeWidth={2} />
       <div className="flex gap-1 mr-2">
         <Heart className="text-sky-blue w-2 h-2" strokeWidth={2} />
         <Heart className="text-sky-blue w-2 h-2" strokeWidth={2} />
       </div>
    </div>
  </MasonryCard>
);

export default function MoreMemories() {
  const tabs = ["All", "Photos", "Chats", "Calls", "Notes", "Gifts"];

  return (
    <PageTransition>
      <div className="flex flex-col items-center mb-4 text-center mt-2 px-4">
        <h1 className="font-handwriting text-[3rem] text-deep-blue mb-0 leading-tight flex items-center gap-2">
          Our Memories <Heart className="text-sky-blue w-6 h-6 fill-sky-blue/20" strokeWidth={2} />
        </h1>
        <p className="text-gray-blue text-sm">Some of my favorite ones 💙</p>
      </div>

    

      {/* Masonry Grid */}
      <div className="px-4 columns-2 gap-3 w-full max-w-lg mx-auto pb-6">
        <PhotoCard 
          imageSrc="/images/18.jpeg" 
          caption={<>Peace</>} 
        />
        
        <ChatCard 
          chats={[
            { text: "I love you taydu", isMe: false },
            { text: "I love you too", isMe: true },
            { text: "kya kar raha hai", isMe: false },
            { text: "just miss you so much", isMe: true },
          ]}
          caption="i wish we talk like this>>>"
        />

        <PhotoCard 
          imageSrc="/images/30.jpeg" 
          caption={<>Best giftt </>} 
        />

        <CallCard 
          imageSrc="/images/4.jpeg"
          caption="Late night calls"
        />

        <PhotoCard 
          imageSrc="/images/5.jpeg" 
          caption={<>Little things<br/>that matter</>} 
          tape={false}
        />

        <PhotoCard 
          imageSrc="/images/3.jpeg" 
          caption="You + me = Peace" 
        />

        <PhotoCard 
          imageSrc="/images/7.jpeg" 
          caption="Who is more white 🧐" 
        />

        <PhotoCard 
          imageSrc="/images/17.jpeg" 
          caption={<>Most fav drawing</>} 
        />

        <ChatCard 
          chats={[
            { text: "Mhuje Ritesh Tayade se shaddi karne hai", isMe: false },
            { text: "Kya sach me ", isMe: true },
            { text: "Kya karna parega uske liya ", isMe: false },
            { text: "mhuje to nachne ka man kar raha hai", isMe: true },
          ]}
          caption="You propoed me"
        />

        <MusicCard />

        <PhotoCard 
          imageSrc="/images/19.jpeg" 
          caption={<>remember this ? 😉 </>} 
        />

        <StickyNoteCard 
          text={<>3 years of<br/>memories,<br/>fights, laughter,<br/>stupid jokes and<br/>unlimited love. 💙</>}
        />
      </div>

     
    </PageTransition>
  );
}
