import React from 'react';
import { ChatMessageBubble } from './ChatMessageBubble';
import { ChatInputBox } from './ChatInputBox';
import { motion } from 'framer-motion';

export function TutorChatPanel({ messages = [], loading, onSend, title = 'AI Tutor' }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col rounded-xl border border-gray-200 bg-white shadow-card overflow-hidden"
      style={{ minHeight: 320 }}
    >
      <div className="px-4 py-3 bg-primary-50 border-b border-gray-200">
        <h3 className="font-semibold text-primary-800">{title}</h3>
        <p className="text-xs text-gray-600">Ask anything about the current lesson.</p>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[200px]">
        {messages.length === 0 && !loading && (
          <p className="text-sm text-gray-500">Send a message to start.</p>
        )}
        {messages.map((msg, i) => (
          <ChatMessageBubble key={i} message={msg} />
        ))}
        {loading && <p className="text-sm text-gray-500">Thinking…</p>}
      </div>
      <ChatInputBox onSend={onSend} disabled={loading} />
    </motion.div>
  );
}
