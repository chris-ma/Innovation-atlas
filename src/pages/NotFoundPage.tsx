import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="flex w-full flex-col items-center gap-3 px-8 py-24 text-center">
      <p className="font-serif text-3xl text-charcoal">Page not found</p>
      <p className="text-[12.5px] text-graphite">There's nothing at this address.</p>
      <Link to="/" className="mt-2 rounded-[8px] bg-charcoal px-5 py-2.5 text-[12px] font-medium text-white hover:bg-charcoal/90">
        Back to Desk
      </Link>
    </div>
  );
}
