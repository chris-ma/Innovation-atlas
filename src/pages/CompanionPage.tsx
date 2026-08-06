import { StillLife } from '../assets/icons';
import Icon from '../components/ui/Icon';
import ChatThread from '../components/companion/ChatThread';
import ChatComposer from '../components/companion/ChatComposer';
import { useCompanion } from '../contexts/CompanionContext';

const suggestions = [
  'Help me design a pricing experiment',
  'Draft interview questions for anglers',
  'Analyze my landing page data',
  "Summarize what I've learned so far",
];

export default function CompanionPage() {
  const { messages, status, configured, send } = useCompanion();
  const hasThread = messages.length > 0 || !configured;

  return (
    <div className="mx-auto flex w-full max-w-[640px] flex-col gap-8 px-4 pt-10 pb-16 sm:px-6">
      <div className="flex items-center gap-1.5">
        <p className="font-serif text-[28px] leading-[34px] text-charcoal">Companion</p>
        <span className="rounded-[4px] bg-stone px-1.5 py-0.5 text-[8.5px] font-semibold tracking-[0.6px] text-graphite">BETA</span>
      </div>

      {hasThread ? (
        <ChatThread messages={messages} configured={configured} sending={status === 'sending'} className="min-h-[240px]" />
      ) : (
        <>
          <div className="flex flex-col gap-2.5">
            <p className="font-serif text-[24px] leading-[30px] text-charcoal">Good thinking, Christopher.</p>
            <p className="text-[13px] leading-5 text-graphite">How can I help you move forward today?</p>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => send(s)}
                className="flex items-start gap-2.5 rounded-[8px] border border-stone bg-parchment p-3.5 text-left hover:border-graphite/40"
              >
                <Icon kind="lines" className="mt-0.5 size-3.5" />
                <p className="flex-1 text-[12px] leading-[17px] text-charcoal">{s}</p>
              </button>
            ))}
          </div>

          <StillLife className="mx-auto max-w-[240px]" />
        </>
      )}

      <ChatComposer onSend={send} disabled={status === 'sending'} />
      <p className="text-[10px] leading-[14px] text-graphite">Companion can make mistakes. Verify important information.</p>
    </div>
  );
}
