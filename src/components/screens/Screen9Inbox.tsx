import React, { useState } from 'react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { INBOX_MESSAGES, InboxMessage } from '../../data/archiveData';
import { Menu, Edit3, Search, Star, User, X, CheckCircle2 } from 'lucide-react';

export const Screen9Inbox: React.FC = () => {
  const { setCurrentScreen } = useWorkspace();
  const [selectedMsg, setSelectedMsg] = useState<InboxMessage | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMessages = INBOX_MESSAGES.filter(
    (msg) =>
      msg.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
      msg.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      msg.preview.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="relative w-full max-w-md mx-auto min-h-[640px] bg-parchment-texture rounded-2xl p-6 paper-shadow border border-[#d7c2a1] flex flex-col justify-between overflow-hidden">
      {/* Top Header */}
      <div>
        <div className="flex items-center justify-between pb-4 border-b border-[#d7c2a1]">
          <button className="text-[#52483d] hover:text-[#2c241d]">
            <Menu className="w-5 h-5" />
          </button>
          <h2 className="font-sans font-semibold text-base text-[#2b2520]">
            Inbox (1)
          </h2>
          <button className="text-[#52483d] hover:text-[#2c241d]">
            <Edit3 className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="my-4 relative">
          <Search className="w-4 h-4 text-[#8c7b64] absolute left-3.5 top-1/2 transform -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search messages"
            className="w-full pl-10 pr-4 py-2.5 bg-[#e8decc] rounded-xl border border-[#d7c2a1] text-xs font-sans text-[#2c241d] placeholder-[#8c7b64] focus:outline-none focus:ring-1 focus:ring-[#525c48]"
          />
        </div>

        {/* Inbox Messages List */}
        <div className="flex flex-col gap-2.5">
          {filteredMessages.map((msg) => (
            <div
              key={msg.id}
              onClick={() => setSelectedMsg(msg)}
              className={`p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                msg.isUnread
                  ? 'bg-[#efe7da] border-[#736553] shadow-sm ring-1 ring-[#736553]/30'
                  : 'bg-[#e8decc]/60 border-[#d7c2a1] hover:bg-[#e8decc]'
              }`}
            >
              <div className="flex items-center gap-3">
                {/* Avatar Icon */}
                <div className="w-9 h-9 rounded-full bg-[#525c48] text-[#efe7da] flex items-center justify-center font-bold text-xs">
                  {msg.sender === 'Me' ? <User className="w-4 h-4" /> : msg.sender[0]}
                </div>

                {/* Content */}
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`font-sans text-xs ${msg.isUnread ? 'font-bold text-[#2c241d]' : 'font-medium text-[#52483d]'}`}>
                      {msg.sender}
                    </span>
                  </div>
                  <p className={`font-sans text-xs ${msg.isUnread ? 'font-semibold text-[#2c241d]' : 'text-[#736553]'}`}>
                    {msg.subject}
                  </p>
                </div>
              </div>

              {/* Time & Star */}
              <div className="flex items-center gap-2">
                <span className="font-sans text-[10px] text-[#8c7b64]">{msg.time}</span>
                {msg.isStar && <Star className="w-3.5 h-3.5 text-amber-600 fill-current" />}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Message Reader Modal */}
      {selectedMsg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-[#efe7da] border-2 border-[#8c7b64] rounded-2xl p-6 max-w-sm w-full shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setSelectedMsg(null)}
              className="absolute top-4 right-4 text-[#736553] hover:text-[#2c241d]"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#525c48] text-[#efe7da] flex items-center justify-center font-bold text-sm">
                {selectedMsg.sender === 'Me' ? <User className="w-5 h-5" /> : selectedMsg.sender[0]}
              </div>
              <div>
                <h4 className="font-sans font-bold text-sm text-[#2c241d]">{selectedMsg.sender}</h4>
                <p className="font-sans text-xs text-[#736553]">{selectedMsg.time}</p>
              </div>
            </div>

            <h3 className="font-serif font-bold text-base text-[#2c241d] mb-3 border-b border-[#d7c2a1] pb-2">
              {selectedMsg.subject}
            </h3>

            <p className="font-typewriter text-xs text-[#4a4035] leading-relaxed whitespace-pre-line mb-6">
              {selectedMsg.fullBody || selectedMsg.preview}
            </p>

            <button
              onClick={() => {
                setSelectedMsg(null);
                setCurrentScreen(10);
              }}
              className="w-full py-2.5 bg-[#525c48] text-[#efe7da] font-sans font-semibold text-xs rounded-lg uppercase tracking-wider hover:bg-[#394234] transition-colors"
            >
              Proceed to Final Word &rarr;
            </button>
          </div>
        </div>
      )}

      {/* Footer Navigation */}
      <div className="pt-4 border-t border-[#d7c2a1] flex justify-between items-center text-xs">
        <span className="text-[#736553]">Archived Communications</span>
        <button
          onClick={() => setCurrentScreen(10)}
          className="text-[#525c48] font-semibold underline hover:text-[#394234]"
        >
          Press & Hold &rarr;
        </button>
      </div>
    </div>
  );
};
