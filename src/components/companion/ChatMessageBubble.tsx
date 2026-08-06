import type { ChatMessage } from '../../types/companion';

type ChatMessageBubbleProps = {
  message: ChatMessage;
};

export default function ChatMessageBubble({ message }: ChatMessageBubbleProps) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] rounded-[10px] px-3 py-2.5 text-[11.5px] leading-[16px] ${
          isUser ? 'bg-charcoal text-white' : 'border border-stone bg-parchment text-charcoal'
        }`}
      >
        {message.content}
      </div>
    </div>
  );
}
