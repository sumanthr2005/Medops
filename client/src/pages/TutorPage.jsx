import React from 'react';
import { motion } from 'framer-motion';
import { TutorChatPanel } from '../components/chat/TutorChatPanel';
import { useTutorChat } from '../hooks/useTutorChat';

export function TutorPage() {
  const { messages, loading, sendMessage } = useTutorChat(null, null);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-text-dark mb-2">AI Tutor</h1>
      <p className="text-gray-600 mb-6">Ask general questions. For lesson-specific help, open the tutor from a lesson page.</p>
      <TutorChatPanel messages={messages} loading={loading} onSend={sendMessage} />
    </motion.div>
  );
}
