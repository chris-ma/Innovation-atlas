import { StillLife } from '../../assets/icons';
import Icon from '../ui/Icon';
import ChatThread from '../companion/ChatThread';
import ChatComposer from '../companion/ChatComposer';
import { useCompanion } from '../../contexts/CompanionContext';

const suggestions = [
  { label: 'Help me design a pricing experiment', icon: 'note' as const },
  { label: 'Draft interview questions for anglers', icon: 'doc' as const },
  { label: 'Analyze my landing page data', icon: 'bars' as const },
  { label: "Summarize what I've learned so far", icon: 'lines' as const },
];

function SuggestionIcon({ kind }: { kind: 'note' | 'doc' | 'bars' | 'lines' }) {
  if (kind === 'bars' || kind === 'lines') return <Icon kind={kind} className="size-3.5" />;
  return (
    <span className="relative block size-3.5 shrink-0">
      <span className="absolute top-[2.5px] left-px h-[9px] w-3 rounded-[2px] border-[1.1px] border-charcoal" />
      {kind === 'doc' && <span className="absolute top-[5px] left-[4.5px] h-px w-[5px] bg-charcoal" />}
    </span>
  );
}

type CompanionPanelProps = {
  open: boolean;
  onClose: () => void;
};

export default function CompanionPanel({ open, onClose }: CompanionPanelProps) {
  const { messages, status, configured, send } = useCompanion();
  const hasThread = messages.length > 0 || !configured;

  return (
    <aside
      className={`fixed inset-y-0 right-0 z-50 flex h-full w-[280px] max-w-[85vw] shrink-0 flex-col gap-3.5 overflow-y-auto border-t border-l border-stone bg-bone px-5 pt-[22px] pb-5 transition-transform duration-200 xl:sticky xl:top-0 xl:z-auto xl:h-screen xl:w-[218px] xl:max-w-none xl:translate-x-0 ${
        open ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <p className="text-[12.5px] font-semibold text-charcoal">Companion</p>
          <span className="rounded-[4px] bg-stone px-1.5 py-0.5 text-[8.5px] font-semibold tracking-[0.6px] text-graphite">BETA</span>
        </div>
        <button type="button" onClick={onClose} className="text-[13px] text-graphite" aria-label="Close Companion">
          ×
        </button>
      </div>

      {hasThread ? (
        <ChatThread messages={messages} configured={configured} sending={status === 'sending'} className="flex-1" />
      ) : (
        <>
          <div className="flex flex-col gap-2.5 pt-6">
            <p className="font-serif text-[21px] leading-[27px] text-charcoal">
              Good thinking,
              <br />
              Christopher.
            </p>
            <p className="text-[11.5px] leading-4 text-graphite">How can I help you move forward today?</p>
          </div>

          <div className="flex flex-col gap-2.5 pt-3.5">
            {suggestions.map((s) => (
              <button
                key={s.label}
                type="button"
                onClick={() => send(s.label)}
                className="flex items-start gap-2.5 rounded-[8px] border border-stone bg-parchment p-3 text-left hover:border-graphite/40"
              >
                <SuggestionIcon kind={s.icon} />
                <p className="flex-1 text-[11px] leading-[15px] text-charcoal">{s.label}</p>
              </button>
            ))}
          </div>

          <div className="flex-1" />
          <StillLife />
        </>
      )}

      <ChatComposer onSend={send} disabled={status === 'sending'} />
      <p className="text-[9.5px] leading-[13px] text-graphite">
        Companion can make mistakes.
        <br />
        Verify important information.
      </p>
    </aside>
  );
}
