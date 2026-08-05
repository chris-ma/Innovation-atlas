import { demandFunnel, priceLadder } from '../../data/fishPlanner';

const BAR_COLOR: Record<string, string> = {
  stone: 'bg-stone',
  forest: 'bg-forest',
  moss: 'bg-moss',
  black: 'bg-black',
};

export default function DemandPanel() {
  return (
    <div className="flex w-full flex-col gap-3.5 rounded-[10px] border-[1.2px] border-clay bg-sand px-5 py-[18px]">
      <div className="flex w-full flex-wrap items-center justify-between gap-2">
        <div className="flex flex-col gap-[3px]">
          <p className="font-serif text-[17px] leading-[21px] text-charcoal">Demand</p>
          <p className="text-[10.5px] leading-[15px] text-graphite">
            Does anyone want it, will they pay, and are they leaving the substitute behind?
          </p>
        </div>
        <div className="rounded-full bg-black/[0.28] px-3 py-1.5">
          <p className="text-[9.5px] font-semibold whitespace-nowrap text-black">PRICE UNRESOLVED</p>
        </div>
      </div>

      <div className="flex flex-col items-stretch gap-3.5 lg:flex-row lg:items-start">
        <div className="flex flex-1 flex-col gap-2.5 rounded-[9px] border border-stone bg-parchment px-[15px] py-3.5">
          <p className="text-[8.5px] font-semibold tracking-[0.8px] text-graphite">DEMAND FUNNEL</p>
          <div className="flex items-baseline justify-between">
            <p className="font-serif text-2xl leading-7 text-forest">21.9%</p>
            <p className="text-[10px] text-graphite">threshold 15%</p>
          </div>
          <div className="flex flex-col gap-2.5">
            {demandFunnel.map((row) => (
              <div key={row.label} className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-[10.5px] text-charcoal">
                  <p>{row.label}</p>
                  <p className="font-medium">{row.value}</p>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone">
                  <div className={`h-1.5 rounded-full ${BAR_COLOR[row.barColor]}`} style={{ width: `${row.barPercent}%` }} />
                </div>
              </div>
            ))}
          </div>
          <p className="text-[10px] leading-[14px] text-graphite">
            Signup conversion cleared its threshold at n = 1,423. The price step is where the funnel stalls.
          </p>
        </div>

        <div className="flex flex-1 flex-col gap-2.5 rounded-[9px] border-[1.2px] border-black/50 bg-parchment px-[15px] py-3.5">
          <p className="text-[8.5px] font-semibold tracking-[0.8px] text-black">PRICE LADDER</p>
          <div className="flex items-baseline justify-between">
            <p className="font-serif text-2xl leading-7 text-black">62 / 100</p>
            <p className="text-[10px] text-graphite">responses</p>
          </div>
          <div className="flex flex-col gap-2.5">
            {priceLadder.map((row) => (
              <div key={row.label} className="flex flex-col gap-1">
                <div className={`flex items-center justify-between text-[10.5px] text-charcoal ${row.emphasis ? 'font-medium' : ''}`}>
                  <p>{row.label}</p>
                  <p className={row.emphasis ? '' : 'font-medium'}>{row.percent}</p>
                </div>
                <div className="relative h-1.5 w-full rounded-full bg-stone">
                  <div
                    className={`h-1.5 rounded-full ${row.emphasis ? 'bg-black' : 'bg-stone'}`}
                    style={{ width: `${row.barPercent}%` }}
                  />
                  {row.thresholdMarker && (
                    <div className="absolute top-1/2 h-4 w-[1.5px] -translate-y-1/2 bg-charcoal" style={{ left: `${row.barPercent}%` }} />
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="rounded-[6px] bg-black/[0.16] px-2.5 py-2">
            <p className="text-[10px] leading-[14px] text-charcoal">
              Provisional. Sitting exactly on the 8% threshold at $29, which is the worst possible place to stop early — resolve at n = 100
              or not at all.
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col gap-2.5 rounded-[9px] border border-stone bg-parchment px-[15px] py-3.5 lg:w-[260px] lg:shrink-0">
          <p className="text-[8.5px] font-semibold tracking-[0.8px] text-forest">DISPLACEMENT</p>
          <div className="flex items-baseline justify-between">
            <p className="font-serif text-2xl leading-7 text-forest">58%</p>
            <p className="text-[10px] text-graphite">of signups</p>
          </div>
          <p className="text-[10.5px] leading-[15px] text-charcoal">
            came from spreadsheets — the substitute Discover identified. The offer is pulling people off the thing they already used.
          </p>
          <div className="flex items-center gap-2 border-t border-stone pt-2 text-graphite">
            <p className="text-[11px]">↩</p>
            <p className="flex-1 text-[9.5px] leading-[13px]">Chains from the Discover substitute map</p>
          </div>
        </div>
      </div>
    </div>
  );
}
