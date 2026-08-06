export default function NotConfiguredNotice() {
  return (
    <div className="flex w-full justify-start">
      <div className="max-w-[85%] rounded-[10px] border border-stone bg-parchment px-3 py-2.5 text-[11.5px] leading-[16px] text-graphite">
        Chat isn't connected yet in this build — an admin needs to set{' '}
        <code className="text-[10.5px]">ANTHROPIC_API_KEY</code> in the deployment's environment variables (see the README).
      </div>
    </div>
  );
}
