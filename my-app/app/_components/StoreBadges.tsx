import { LINKS } from "../_lib/site";

/** App Store on the first row, Google Play on the second, same width. */
export default function StoreBadges({ className = "" }: { className?: string }) {
  return (
    <div className={`flex w-[13.5rem] flex-col gap-3 ${className}`}>
      <Badge href={LINKS.appStore} small="Download on the" label="App Store" icon={<AppleLogo />} />
      <Badge href={LINKS.googlePlay} small="GET IT ON" label="Google Play" icon={<GooglePlayLogo />} />
    </div>
  );
}

function Badge({
  href,
  small,
  label,
  icon,
}: {
  href: string;
  small: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      data-store
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${small} ${label}`}
      className="flex h-16 w-full items-center gap-3 rounded-xl border border-[#a6a6a6] bg-black px-4 text-white transition-[background-color,translate] hover:-translate-y-0.5 hover:bg-[#111]"
    >
      <span className="flex w-8 shrink-0 justify-center">{icon}</span>
      <span className="flex flex-col leading-none">
        <span className="text-[11px] font-medium">{small}</span>
        <span className="mt-1 text-[22px] font-semibold tracking-tight">{label}</span>
      </span>
    </a>
  );
}

function AppleLogo() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.73-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.87-.76-1.47.02-2.83.86-3.59 2.18-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.3-.88-2.3-3.52ZM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.54 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.56-1.23Z" />
    </svg>
  );
}

/** The four-colour Google Play triangle. */
function GooglePlayLogo() {
  return (
    <svg width="26" height="28" viewBox="0 0 26 28" aria-hidden>
      <path d="M1.2 1.1 14.6 14 1.2 26.9c-.4-.3-.6-.8-.6-1.4V2.5c0-.6.2-1.1.6-1.4Z" fill="#4285F4" />
      <path d="M19.1 9.6 14.6 14 1.2 1.1c.5-.4 1.3-.5 2-.1l15.9 8.6Z" fill="#34A853" />
      <path d="M19.1 18.4 3.2 27c-.7.4-1.5.3-2-.1L14.6 14l4.5 4.4Z" fill="#EA4335" />
      <path d="m24.1 15.7-5 2.7-4.5-4.4 4.5-4.4 5 2.7c1.3.7 1.3 2.7 0 3.4Z" fill="#FBBC04" />
    </svg>
  );
}
