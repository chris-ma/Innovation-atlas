import { useState, type FormEvent } from 'react';
import { SendIcon } from '../../assets/icons';

type ChatComposerProps = {
  onSend: (text: string) => void;
  disabled?: boolean;
};

export default function ChatComposer({ onSend, disabled }: ChatComposerProps) {
  const [value, setValue] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!value.trim()) return;
    onSend(value);
    setValue('');
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center justify-between rounded-[8px] border border-stone bg-white py-[11px] pr-[11px] pl-[13px]"
    >
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Ask anything..."
        disabled={disabled}
        className="w-full bg-transparent text-[11px] text-charcoal outline-none placeholder:text-graphite disabled:opacity-60"
      />
      <button type="submit" disabled={disabled || !value.trim()} className="shrink-0 text-graphite disabled:opacity-40">
        <SendIcon className="size-3" />
      </button>
    </form>
  );
}
