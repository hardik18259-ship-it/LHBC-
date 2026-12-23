import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { ChatWindow } from '../../components/chat/ChatWindow';

export const ChatPage = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState([
    { senderId: 'c1', receiverId: user.id, text: 'Remember to bring full sparring gear for Batch A tomorrow.', timestamp: new Date().toISOString() }
  ]);

  const handleSend = (msg) => {
    setMessages(prev => [...prev, msg]);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 my-6 space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <span className="text-xs font-black text-red-600 uppercase tracking-widest block mb-1">DIRECT COMMUNICATION</span>
        <h1 className="text-2xl font-black text-slate-900">Message Head Coach Pravin Gohil</h1>
      </div>
      <ChatWindow 
        targetUser={{ id: 'c1', name: 'Head Coach Pravin Gohil' }}
        messages={messages}
        onSendMessage={handleSend}
      />
    </div>
  );
};