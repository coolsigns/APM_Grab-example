import React from 'react';
import { ArrowLeft, MessageSquare, Send, CheckCircle2 } from 'lucide-react';

interface MessagesScreenProps {
  onBack: () => void;
}

export const MessagesScreen: React.FC<MessagesScreenProps> = ({ onBack }) => {
  const mockChats = [
    {
      id: 'msg-1',
      sender: 'GrabFood Rider • Ahmad',
      subtitle: 'I have arrived at Asia Square Tower 1 lobby!',
      time: '1:14 PM',
      unread: false,
      status: 'Delivered',
    },
    {
      id: 'msg-2',
      sender: 'GrabMart Support',
      subtitle: 'Your Cold Storage order has been packed and is ready.',
      time: 'Yesterday',
      unread: false,
      status: 'Closed',
    },
    {
      id: 'msg-3',
      sender: 'GrabRewards Concierge',
      subtitle: 'You unlocked 500 bonus points from your latest ride!',
      time: 'Jul 28',
      unread: false,
      status: 'System',
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div className="border-b-4 border-black pb-4 flex justify-between items-center">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-black/60 block">
            // LIVE COMM // DRIVERS & MERCHANTS
          </span>
          <h1 className="text-3xl font-black uppercase tracking-tight text-black">
            MESSAGES CENTER
          </h1>
        </div>
        <button
          onClick={onBack}
          className="bg-black text-[#00FF00] border-2 border-black px-3 py-1.5 text-xs font-black uppercase tracking-widest hover:bg-[#00FF00] hover:text-black transition-colors flex items-center gap-1 shadow-[2px_2px_0px_0px_#000]"
        >
          <ArrowLeft className="w-4 h-4" />
          HOME
        </button>
      </div>

      <div className="space-y-4">
        {mockChats.map((chat) => (
          <div
            key={chat.id}
            className="bg-white border-4 border-black p-4 flex justify-between items-center shadow-[6px_6px_0px_0px_#000] hover:shadow-[3px_3px_0px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] transition-all cursor-pointer"
          >
            <div className="flex gap-4 items-center">
              <div className="w-12 h-12 bg-black text-[#00FF00] border-2 border-black flex items-center justify-center shrink-0">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-black uppercase tracking-tight text-black">
                    {chat.sender}
                  </h3>
                  <span className="text-[10px] font-mono font-bold uppercase bg-[#f4f4f2] border border-black px-1.5 py-0.5">
                    {chat.status}
                  </span>
                </div>
                <p className="text-xs font-mono font-bold text-black/80 mt-1">
                  {chat.subtitle}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-end gap-2">
              <span className="text-[11px] font-mono font-bold text-black/60">
                {chat.time}
              </span>
              <CheckCircle2 className="w-4 h-4 text-[#00FF00] fill-black" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
