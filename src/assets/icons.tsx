// Hand-authored line icons matching the Figma design's minimal monoline style.
// The Figma file's exported icon assets live on www.figma.com, which this
// environment's egress policy blocks — these are faithful re-creations of the
// same simple geometry rather than pixel exports.

type IconProps = {
  className?: string;
};

export function LogoMark({ className }: IconProps) {
  return (
    <svg viewBox="0 0 15 13" fill="none" className={className} aria-hidden="true">
      <path d="M7.5 0L15 13H0L7.5 0Z" fill="currentColor" />
    </svg>
  );
}

export function MenuIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
      <path d="M2.5 5h13M2.5 9h13M2.5 13h13" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function SparkIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
      <path
        d="M9 2.5c.4 2.4 1.1 3.9 2 4.8.9.9 2.4 1.6 4.8 2-2.4.4-3.9 1.1-4.8 2-.9.9-1.6 2.4-2 4.8-.4-2.4-1.1-3.9-2-4.8-.9-.9-2.4-1.6-4.8-2 2.4-.4 3.9-1.1 4.8-2 .9-.9 1.6-2.4 2-4.8Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SearchIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 9 9" fill="none" className={className} aria-hidden="true">
      <circle cx="4.5" cy="4.5" r="3.75" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

export function BellIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 1.5c-1.8 0-3.2 1.4-3.2 3.2v2c0 .5-.2 1-.5 1.4L3 9.6c-.5.6-.1 1.4.6 1.4h9c.7 0 1.1-.9.6-1.4l-1.3-1.5c-.3-.4-.5-.9-.5-1.4v-2c0-1.8-1.4-3.2-3.2-3.2Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path d="M6.6 13c.3.6.8 1 1.4 1s1.1-.4 1.4-1" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

export function ShareIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 11 11" fill="none" className={className} aria-hidden="true">
      <path d="M5.5 0v6.8" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M2.8 3 5.5 0l2.7 3" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M1 5v4.2c0 1 .8 1.8 1.8 1.8h5.4c1 0 1.8-.8 1.8-1.8V5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

export function FlaskIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 17 17" fill="none" className={className} aria-hidden="true">
      <path d="M6.8 1.5h3.4" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M7.3 1.5v4.3L3.2 12c-.7 1.2.2 2.6 1.5 2.6h6.6c1.3 0 2.2-1.4 1.5-2.6L9.7 5.8V1.5" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M5.3 10.3h6.4" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

export function LandingPageIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 17 17" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="1.5" width="13" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.1" />
      <path d="M2 5.5h13" stroke="currentColor" strokeWidth="1.1" />
      <path d="M4.8 8.3h7.4M4.8 10.8h7.4M4.8 13.3h4.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

export function InterviewIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 17 17" fill="none" className={className} aria-hidden="true">
      <path
        d="M2 4.2c0-1 .8-1.8 1.8-1.8h9.4c1 0 1.8.8 1.8 1.8v6c0 1-.8 1.8-1.8 1.8H7.8L4.6 14.6a.4.4 0 0 1-.6-.3v-2.3H3.8c-1 0-1.8-.8-1.8-1.8v-6Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path d="M5.3 6h6.4M5.3 8.5h4" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

export function PricingIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 17 17" fill="none" className={className} aria-hidden="true">
      <path
        d="M2.2 8.6 8.6 2.2c.3-.3.7-.5 1.2-.5h4c.6 0 1.1.5 1.1 1.1v4c0 .5-.2.9-.5 1.2L7.9 14.4c-.5.5-1.3.5-1.8 0L2.2 10.4c-.5-.5-.5-1.3 0-1.8Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <circle cx="11.2" cy="5.3" r="1" fill="currentColor" />
    </svg>
  );
}

export function SmokeTestIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 17 17" fill="none" className={className} aria-hidden="true">
      <path d="M9 1.5 3.5 9.3h4L7 15.5l6.5-8.4H9.3L9 1.5Z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
    </svg>
  );
}

export function ConciergeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 17 17" fill="none" className={className} aria-hidden="true">
      <path d="M8.5 2.5v4M6.8 3.3l1.7 1.7 1.7-1.7" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
      <path
        d="M2.5 10.2c0-1 .8-1.7 1.7-1.7h8.6c1 0 1.7.8 1.7 1.7v.6c0 2.3-2.7 4.2-6 4.2s-6-1.9-6-4.2v-.6Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChatSuggestionIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 14 14" fill="none" className={className} aria-hidden="true">
      <path
        d="M1.5 3.5c0-.8.7-1.5 1.5-1.5h8c.8 0 1.5.7 1.5 1.5v5c0 .8-.7 1.5-1.5 1.5H6L3.6 12a.3.3 0 0 1-.5-.2V10H3c-.8 0-1.5-.7-1.5-1.5v-5Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function EditSuggestionIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 14 14" fill="none" className={className} aria-hidden="true">
      <path
        d="M8.9 2.1 11.9 5.1 4.6 12.4l-3.4.6.6-3.4L8.9 2.1Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChartSuggestionIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 14 14" fill="none" className={className} aria-hidden="true">
      <path d="M2 12.5V6.2M6 12.5V1.5M10 12.5V4" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M1.5 12.5h11" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

export function ListSuggestionIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 14 14" fill="none" className={className} aria-hidden="true">
      <path d="M4.5 3h8M4.5 7h8M4.5 11h8" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      <circle cx="1.7" cy="3" r="0.9" fill="currentColor" />
      <circle cx="1.7" cy="7" r="0.9" fill="currentColor" />
      <circle cx="1.7" cy="11" r="0.9" fill="currentColor" />
    </svg>
  );
}

export function GenericLibraryIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 17 17" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 1.8h9v13.4l-4.5-2.8-4.5 2.8V1.8Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LockIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="7" width="10" height="7" rx="1.6" stroke="currentColor" strokeWidth="1.1" />
      <path d="M5.2 7V4.8a2.8 2.8 0 0 1 5.6 0V7" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      <circle cx="8" cy="10.3" r="1" fill="currentColor" />
    </svg>
  );
}

export function UserIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <circle cx="8" cy="5.2" r="2.7" stroke="currentColor" strokeWidth="1.1" />
      <path d="M2.5 14c.9-3 3-4.5 5.5-4.5s4.6 1.5 5.5 4.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

export function LogoutIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path d="M6.5 2H3.5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M10.5 5 14 8l-3.5 3M14 8H6" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SendIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path d="M14 2 6.5 9.5M14 2 9.5 14l-3-4.5L2 6.5 14 2Z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
    </svg>
  );
}

export function CompassIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 14 14" fill="none" className={className} aria-hidden="true">
      <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.1" />
      <path d="M9 5 6.2 6.2 5 9l2.8-1.2L9 5Z" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" />
    </svg>
  );
}

// Reproduces the Companion panel's "Still Life" illustration node-for-node
// (three overlapping mound ellipses + four reed stems with seed-head dots) —
// the source PNG/SVG fills live on www.figma.com, which is network-blocked
// here, but the exact geometry was available from get_design_context.
const REEDS = [
  { stemLeft: 58.71, stemTop: 56, stemH: 29.585, rotate: 12.1, dotLeft: 52.5, dotTop: 52 },
  { stemLeft: 95, stemTop: 31.91, stemH: 41.968, rotate: -4.4, dotLeft: 97.5, dotTop: 28 },
  { stemLeft: 113, stemTop: 63.7, stemH: 25.491, rotate: -14.3, dotLeft: 124.5, dotTop: 60 },
  { stemLeft: 78.12, stemTop: 18, stemH: 49.986, rotate: 3.3, dotLeft: 76.5, dotTop: 14 },
];

export function StillLife({ className }: IconProps) {
  return (
    <div className={`relative h-[150px] w-full overflow-hidden ${className ?? ''}`}>
      <div className="absolute top-[96px] left-[52px] h-[52px] w-[72px] rounded-[50%] bg-sand" />
      <div className="absolute top-[116px] left-[22px] h-[32px] w-[44px] rounded-[50%] bg-stone" />
      <div className="absolute top-[74px] left-[68px] h-[46px] w-[38px] rounded-[50%] bg-sand/80" />
      {REEDS.map((reed, i) => (
        <div key={i}>
          <div
            className="absolute w-[1.2px] origin-center bg-graphite"
            style={{
              left: reed.stemLeft,
              top: reed.stemTop,
              height: reed.stemH,
              transform: `rotate(${reed.rotate}deg)`,
            }}
          />
          <div className="absolute size-1 rounded-full bg-forest" style={{ left: reed.dotLeft, top: reed.dotTop }} />
        </div>
      ))}
    </div>
  );
}
