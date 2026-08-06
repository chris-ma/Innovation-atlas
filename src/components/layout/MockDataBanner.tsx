import { isAppwriteConfigured } from '../../lib/appwrite';

export default function MockDataBanner() {
  if (isAppwriteConfigured()) return null;

  return (
    <div className="flex w-full flex-wrap items-center justify-center gap-1.5 bg-clay/25 px-4 py-2 text-center text-[11px] text-charcoal">
      <span>Showing mock data — Appwrite isn't connected in this build.</span>
      <span className="font-medium">See docs/APPWRITE_SETUP.md to go live.</span>
    </div>
  );
}
