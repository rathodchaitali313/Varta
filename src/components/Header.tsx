import { MessageSquareText } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/85 backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-[760px] items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand">
            <MessageSquareText className="h-4 w-4 text-white" aria-hidden="true" />
          </span>
          <span className="text-[15px] font-semibold tracking-tight text-ink">Varta</span>
          <span className="hidden text-[13px] text-ink-muted sm:inline">Public Notice Assistant</span>
        </div>
        <a
          href="#how-it-works"
          className="text-[13px] font-medium text-ink-soft transition-colors hover:text-brand"
        >
          How it works
        </a>
      </div>
    </header>
  );
}
