import React, { useState, useEffect, useRef } from 'react';

const CHAT_KEY = 'lh_boxer_chat_messages';
const SESSION_KEY = 'lionheart_auth_user';

const INITIAL_MESSAGES = [
  {
    id: 'm1',
    sender: 'Coach Pravin Gohil',
    role: 'coach',
    tag: 'Pinned',
    text: 'Hand wraps, clean indoor shoes, and water bottles are mandatory before warm-ups. Attendance is marked strictly by the coaching staff.',
    time: '04:15 PM',
  },
  {
    id: 'm2',
    sender: 'LHBC Desk',
    role: 'admin',
    tag: 'Fees',
    text: 'Entry fee is ₹500 and monthly fee is ₹1,000. Once verified by the coach, your Printable ID Card unlocks in Profile.',
    time: '04:20 PM',
  },
];

function readSessionUser() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
  } catch {
    return null;
  }
}

export const ChatPage = ({ user, embedded = false, onBack }) => {
  const activeUser = user || readSessionUser();
  const senderName = activeUser?.name || 'Athlete';
  const lhbcId = activeUser?.lhbcId || 'LHBC';

  const [messages, setMessages] = useState([]);
  const [filter, setFilter] = useState('all'); // 'all' | 'coach' | 'boxer'
  const [draft, setDraft] = useState('');
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(CHAT_KEY) || 'null');
      if (Array.isArray(saved) && saved.length > 0) {
        setMessages(saved);
        return;
      }
    } catch {
      // Fallback to initial messages
    }
    setMessages(INITIAL_MESSAGES);
    localStorage.setItem(CHAT_KEY, JSON.stringify(INITIAL_MESSAGES));
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, filter]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;

    const next = [
      ...messages,
      {
        id: `m_${Date.now()}`,
        sender: senderName,
        role: 'boxer',
        tag: lhbcId,
        text,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ];
    setMessages(next);
    localStorage.setItem(CHAT_KEY, JSON.stringify(next));
    setDraft('');
    inputRef.current?.focus();
  };

  const visibleMessages = messages.filter((m) => {
    if (filter === 'coach') return m.role === 'coach' || m.role === 'admin';
    if (filter === 'boxer') return m.role === 'boxer';
    return true;
  });

  return (
    <section
      aria-label="Club Chat"
      className={
        embedded
          ? 'w-full flex flex-col bg-white border border-zinc-200 rounded-md overflow-hidden min-h-[72dvh] max-h-[82dvh]'
          : 'w-full flex flex-col bg-white min-h-dvh'
      }
    >
      {/* Light Header */}
      <header className="shrink-0 bg-white text-zinc-900 border-b-2 border-[#C8102E] px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="shrink-0 h-9 px-3 rounded-md bg-zinc-100 hover:bg-zinc-200 border border-zinc-300 text-xs font-bold uppercase tracking-wider text-zinc-900 transition-colors"
            >
              &larr; Back
            </button>
          )}
          <div className="min-w-0">
            <h1 className="text-sm font-black uppercase tracking-[0.08em] text-zinc-900 truncate">
              Lion Heart Club Chat
            </h1>
            <p className="text-[11px] text-zinc-500 truncate">
              Coach Pravin Gohil &bull; Batch 1 &amp; Batch 2 (Mon–Fri)
            </p>
          </div>
        </div>

        <a
          href="https://wa.me/918898081150"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded-md bg-[#C8102E] hover:bg-[#A60D25] text-white text-[10px] font-black uppercase tracking-wider px-3.5 py-2 transition-colors"
        >
          WhatsApp
        </a>
      </header>

      {/* Filter Strip */}
      <div className="shrink-0 px-4 sm:px-6 py-2 bg-zinc-50 border-b border-zinc-200 flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-1.5">
          {[
            { id: 'all', label: 'All Messages' },
            { id: 'coach', label: 'Coach & Desk' },
            { id: 'boxer', label: 'My Notes' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-md px-3 py-1 text-[11px] font-black uppercase tracking-wider transition-colors ${
                filter === tab.id
                  ? 'bg-[#C8102E] text-white'
                  : 'bg-white text-zinc-700 border border-zinc-200 hover:bg-zinc-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <span className="text-[11px] font-semibold text-zinc-500">
          Posting as <strong className="text-zinc-900">{senderName}</strong>
        </span>
      </div>

      {/* Scrollable Message List */}
      <div className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-6 py-5 space-y-3 bg-zinc-100/80">
        {visibleMessages.length === 0 ? (
          <div className="h-full flex items-center justify-center text-xs font-semibold text-zinc-500">
            No messages in this filter yet.
          </div>
        ) : (
          visibleMessages.map((msg) => {
            const isSelf = msg.role === 'boxer';
            return (
              <div key={msg.id} className={`flex flex-col ${isSelf ? 'items-end' : 'items-start'}`}>
                <div
                  className={`w-fit max-w-[88%] sm:max-w-[65%] rounded-md px-4 py-2.5 text-sm ${
                    isSelf
                      ? 'bg-[#C8102E] text-white'
                      : 'bg-white text-zinc-900 border border-zinc-200 border-l-4 border-l-[#C8102E]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 mb-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] font-black uppercase tracking-[0.1em] ${
                          isSelf ? 'text-white/95' : 'text-[#C8102E]'
                        }`}
                      >
                        {msg.sender}
                      </span>
                      {msg.tag && (
                        <span
                          className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded ${
                            isSelf ? 'bg-black/20 text-white' : 'bg-zinc-100 text-zinc-700'
                          }`}
                        >
                          {msg.tag}
                        </span>
                      )}
                    </div>
                    <span className={`text-[10px] tabular-nums ${isSelf ? 'text-white/80' : 'text-zinc-400'}`}>
                      {msg.time}
                    </span>
                  </div>
                  <p className="leading-relaxed text-[13px]">{msg.text}</p>
                </div>
              </div>
            );
          })
        )}
        <div ref={bottomRef} />
      </div>

      {/* Always-Visible Blank Text Box */}
      <form
        onSubmit={handleSubmit}
        className="shrink-0 px-4 sm:px-6 py-3 bg-white border-t border-zinc-200 flex items-center gap-2.5"
      >
        <label htmlFor="lh-chat-input" className="sr-only">
          Type a message
        </label>
        <input
          ref={inputRef}
          id="lh-chat-input"
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Type a message"
          autoComplete="off"
          className="flex-1 min-w-0 rounded-md bg-zinc-50 border border-zinc-300 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:border-[#C8102E] focus:outline-none"
        />
        <button
          type="submit"
          className="shrink-0 rounded-md bg-[#C8102E] hover:bg-[#A60D25] text-white text-xs font-black uppercase tracking-[0.1em] px-6 py-3 transition-colors"
        >
          Send
        </button>
      </form>
    </section>
  );
};

export default ChatPage;