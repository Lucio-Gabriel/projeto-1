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

export default function Footer() {
  return (
    <footer id="contact" className="bg-brand-green-900 text-cream-50">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">

          <div className="flex flex-col gap-4">
            <Link
              href="#"
              className="flex items-center gap-2.5 group w-fit focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green-300 rounded-sm"
            >
              <PawIcon className="h-6 w-6 text-brand-green-300 transition-colors group-hover:text-amber-warm" />
              <span className="font-display text-lg font-bold">
                Harmonic&nbsp;Crescent&nbsp;Pet
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-brand-green-300">
              Cuidando de cada pata, bico e bigode desde 2009.
            </p>
            <div className="mt-1">
              <Link
                href="#contact"
                className="inline-flex rounded-full bg-brand-green-500 px-5 py-2 text-sm font-semibold text-white transition-all hover:bg-brand-green-300 hover:text-brand-green-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green-300"
              >
                Agendar Consulta
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-brand-green-500">
              Links Rápidos
            </h3>
            <nav aria-label="Rodapé">
              <ul className="flex flex-col gap-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-brand-green-300 transition-colors hover:text-cream-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand-green-300 rounded-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-brand-green-500">
              Contato
            </h3>
            <address className="flex flex-col gap-2 text-sm text-brand-green-300 not-italic">
              <span>
                <span aria-hidden="true">📍 </span>
                Rua das Flores, 123 — São Paulo, SP
              </span>
              <span>
                <span aria-hidden="true">📞 </span>
                (11) 99999-0000
              </span>
              <a
                href="mailto:contato@harmonicpet.com.br"
                className="hover:text-cream-50 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand-green-300 rounded-sm"
              >
                <span aria-hidden="true">✉️ </span>
                contato@harmonicpet.com.br
              </a>
              <span>
                <span aria-hidden="true">🕐 </span>
                Seg–Sáb: 8h às 19h
              </span>
            </address>
          </div>
        </div>
      </div>

      <div className="border-t border-brand-green-700/50">
        <div className="mx-auto max-w-7xl px-4 py-5 text-center text-xs text-brand-green-300/60 sm:px-8">
          <span translate="no">© {new Date().getFullYear()} Harmonic Crescent Pet.</span>
          {' '}Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
