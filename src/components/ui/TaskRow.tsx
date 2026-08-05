type TaskRowProps = {
  state: 'checked' | 'unchecked' | 'inField';
  children: React.ReactNode;
};

export default function TaskRow({ state, children }: TaskRowProps) {
  return (
    <div className="flex items-start gap-2">
      <span
        className={`mt-0.5 flex size-[11px] shrink-0 items-center justify-center rounded-[3px] ${
          state === 'checked'
            ? 'bg-forest'
            : state === 'inField'
              ? 'border-[1.1px] border-charcoal'
              : 'border-[1.1px] border-stone'
        }`}
      >
        {state === 'checked' && <span className="text-[7px] font-medium text-white">✓</span>}
      </span>
      <p className="text-[10.5px] leading-[15px] text-charcoal">{children}</p>
    </div>
  );
}
