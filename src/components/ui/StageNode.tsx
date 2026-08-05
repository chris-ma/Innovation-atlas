type StageNodeProps = {
  state: 'completed' | 'active' | 'upcoming';
  index: number;
};

export default function StageNode({ state, index }: StageNodeProps) {
  const styles = {
    completed: 'bg-forest text-white',
    active: 'bg-charcoal text-white',
    upcoming: 'bg-parchment border border-stone text-graphite',
  }[state];

  return (
    <div className={`flex size-8 items-center justify-center rounded-full font-semibold text-[12.5px] ${styles}`}>
      {state === 'completed' ? '✓' : index}
    </div>
  );
}
