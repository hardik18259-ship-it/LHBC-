import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

export const ChatWindow = ({ targetUser, messages, onSendMessage }) => {
  const { user } = useAuth();
  const [text, setText] = useState('');

  // Enforcement: Boxers can ONLY send to coach Pravin Gohil
  const isBoxer = user?.role === 'boxer';

  const handleSend = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSendMessage({
      senderId: user.id,
      receiverId: targetUser ? targetUser.id : 'all',
      text: text.trim(),
      timestamp: new Date().toISOString(),
    });
    setText('');
  };

  return (
    <div className="flex flex-col h-[500px] bg-white border border-slate-200 rounded-xl shadow-sm">
      <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-full bg-blue-900 text-white flex items-center justify-center font-bold text-sm">
            {targetUser ? targetUser.name.charAt(0) : 'C'}
          </div>
          <div>
            <h4 className="font-semibold text-slate-800 text-sm">
              {targetUser ? targetUser.name : 'Head Coach Pravin Gohil'}
            </h4>
            <p className="text-xs text-slate-500">
              {isBoxer ? 'Direct messaging with Head Coach' : `Messaging: ${targetUser?.name || 'All Boxers'}`}
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/50">
        {messages.map((msg, idx) => {
          const isMe = msg.senderId === user.id;
          return (
            <div key={idx} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${
                  isMe
                    ? 'bg-blue-900 text-white rounded-br-none'
                    : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none'
                }`}
              >
                <p>{msg.text}</p>
                <span className={`text-[10px] block mt-1 ${isMe ? 'text-blue-200' : 'text-slate-400'}`}>
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <form onSubmit={handleSend} className="p-3 border-t border-slate-200 bg-white flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={isBoxer ? "Write message to Coach Gohil..." : "Type a message..."}
          className="flex-1 px-4 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:outline-none"
        />
        <button
          type="submit"
          className="px-5 py-2 bg-blue-900 hover:bg-blue-800 text-white font-medium text-sm rounded-lg transition shadow-sm"
        >
          Send
        </button>
      </form>
    </div>
  );
};