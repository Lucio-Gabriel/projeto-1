import Link from 'next/link';
import { NAV_LINKS } from '@/lib/content';

function PawIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <ellipse cx="6.5" cy="9" rx="2" ry="2.5" />
      <ellipse cx="10" cy="6.5" rx="2" ry="2.5" />
      <ellipse cx="14" cy="6.5" rx="2" ry="2.5" />
      <ellipse cx="17.5" cy="9" rx="2" ry="2.5" />
      <ellipse cx="12" cy="17" rx="5.5" ry="4.5" />
    </svg>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-brand-green-900/95 backdrop-blur-sm border-b border-brand-green-700/50 text-cream-50">
      <div className="mx-auto flex max-w-7xl items-center gap-8 px-4 py-4 sm:px-8">
        <Link
          href="#"
          className="mr-auto flex items-center gap-2.5 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green-300 rounded-sm"
        >
          <PawIcon className="h-6 w-6 text-brand-green-300 transition-colors group-hover:text-amber-warm" />
          <span className="font-display text-base font-bold tracking-tight">
            Harmonic&nbsp;Crescent&nbsp;Pet
          </span>
        </Link>

        <nav aria-label="Menu principal" className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-brand-green-300 transition-colors hover:text-cream-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green-300 rounded-sm"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="#contact"
          className="shrink-0 rounded-full bg-brand-green-500 px-5 py-2 text-sm font-semibold text-white transition-all hover:bg-brand-green-300 hover:text-brand-green-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green-300"
        >
          Agendar
        </Link>
      </div>
    </header>
  );
}
