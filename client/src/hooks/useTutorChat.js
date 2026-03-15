import { useState, useCallback } from 'react';
import { chatApi } from '../utils/api';

export function useTutorChat(lessonId, lessonContent) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendMessage = useCallback(
    async (text) => {
      if (!text?.trim()) return;
      const userMsg = { role: 'user', content: text };
      setMessages((m) => [...m, userMsg]);
      setLoading(true);
      setError(null);
      try {
        const { data } = await chatApi.post(text, lessonId, lessonContent);
        setMessages((m) => [...m, { role: data.role || 'assistant', content: data.message }]);
      } catch (err) {
        setError(err.response?.data?.error || err.message);
        setMessages((m) => [...m, { role: 'assistant', content: 'Sorry, I could not respond. Try again.' }]);
      } finally {
        setLoading(false);
      }
    },
    [lessonId, lessonContent]
  );

  const clear = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return { messages, loading, error, sendMessage, clear };
}
