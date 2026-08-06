import { useCallback, useState } from 'react';
import { sendChatMessage } from '../lib/claude';
import type { ChatMessage } from '../types/companion';

function makeId() {
  return Math.random().toString(36).slice(2);
}

export function useCompanionChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [status, setStatus] = useState<'idle' | 'sending'>('idle');
  const [configured, setConfigured] = useState(true);

  const send = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || status === 'sending') return;

      const userMessage: ChatMessage = { id: makeId(), role: 'user', content: trimmed };
      const nextMessages = [...messages, userMessage];
      setMessages(nextMessages);
      setStatus('sending');

      const result = await sendChatMessage(nextMessages);

      if (result.ok) {
        setMessages((prev) => [...prev, { id: makeId(), role: 'assistant', content: result.reply }]);
        setConfigured(true);
      } else if (result.notConfigured) {
        setConfigured(false);
      } else {
        setMessages((prev) => [...prev, { id: makeId(), role: 'assistant', content: result.message }]);
      }

      setStatus('idle');
    },
    [messages, status],
  );

  return { messages, status, configured, send };
}
