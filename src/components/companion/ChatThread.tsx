import ChatMessageBubble from './ChatMessageBubble';
import NotConfiguredNotice from './NotConfiguredNotice';
import type { ChatMessage } from '../../types/companion';

type ChatThreadProps = {
  messages: ChatMessage[];
  configured: boolean;
  sending: boolean;
  className?: string;
};

export default function ChatThread({ messages, configured, sending, className = '' }: ChatThreadProps) {
  if (messages.length === 0 && configured) return null;

  return (
    <div className={`flex flex-col gap-2.5 overflow-y-auto ${className}`}>
      {messages.map((message) => (
        <ChatMessageBubble key={message.id} message={message} />
      ))}
      {!configured && <NotConfiguredNotice />}
      {sending && <p className="text-[10.5px] text-graphite">Thinking…</p>}
    </div>
  );
}
