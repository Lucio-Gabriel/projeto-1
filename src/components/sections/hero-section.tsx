import Link from 'next/link';

function PawPrint({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="currentColor" className={className} aria-hidden="true">
      {/* Toe pads */}
      <ellipse cx="48" cy="82" rx="16" ry="22" />
      <ellipse cx="82" cy="58" rx="16" ry="22" />
      <ellipse cx="118" cy="58" rx="16" ry="22" />
      <ellipse cx="152" cy="82" rx="16" ry="22" />
      {/* Main pad — organic bean shape */}
      <path d="M100 186 C58 186 38 167 38 147 C38 127 58 112 80 108 C90 105 98 110 100 118 C102 110 110 105 120 108 C142 112 162 127 162 147 C162 167 142 186 100 186 Z" />
    </svg>
  );
}

function ArrowRight({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 10h12M12 6l4 4-4 4" />
    </svg>
  );
}

export default function HeroSection() {
  return (
    <section aria-label="Apresentação">
      <div className="flex min-h-screen flex-col lg:flex-row">

        {/* Left — editorial text */}
        <div className="flex flex-1 flex-col justify-center bg-brand-green-900 px-6 py-24 text-cream-50 sm:px-12 lg:px-16 xl:px-20">
          <span className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-brand-green-700 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-green-300">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-green-300" aria-hidden="true" />
            São Paulo · Desde 2009
          </span>

          <h1 className="font-display text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl">
            Todo Pet<br />
            Merece o{' '}
            <em className="text-amber-warm not-italic">
              Melhor
            </em>
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-brand-green-300 sm:text-lg">
            Banho & tosa, veterinário, hotel e pet shop premium — tudo que
            seu companheiro precisa, com quem realmente ama animais.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-amber-warm px-7 py-3.5 font-semibold text-brand-green-900 transition-all hover:bg-amber-dark hover:text-cream-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-warm"
            >
              Agendar Agora
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-brand-green-700 px-7 py-3.5 font-semibold text-cream-50 transition-all hover:border-brand-green-500 hover:bg-brand-green-700/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green-300"
            >
              Ver Serviços
            </Link>
          </div>

          <div className="mt-2 flex items-center gap-2 text-xs text-brand-green-300/70">
            <span aria-hidden="true">★★★★★</span>
            <span>Mais de 500 famílias confiam em nós</span>
          </div>
        </div>

        {/* Right — paw visual */}
        <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-cream-50 px-8 py-24">
          {/* Depth circles */}
          <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
            <div className="h-[28rem] w-[28rem] rounded-full bg-brand-green-100/70" />
          </div>
          <div className="absolute right-8 top-12 h-40 w-40 rounded-full bg-brand-green-50" aria-hidden="true" />
          <div className="absolute left-6 bottom-20 h-24 w-24 rounded-full bg-cream-200/60" aria-hidden="true" />

          {/* Main paw */}
          <div className="relative z-10">
            <PawPrint className="h-64 w-64 text-brand-green-500 drop-shadow-lg sm:h-72 sm:w-72 lg:h-80 lg:w-80" />
          </div>

          {/* Floating badge */}
          <div className="absolute bottom-10 left-8 flex items-center gap-3 rounded-2xl bg-white px-5 py-3.5 shadow-xl ring-1 ring-brand-green-100">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-warm text-sm font-bold text-white"
              aria-hidden="true"
            >
              ★
            </div>
            <div>
              <p className="text-sm font-bold text-brand-green-900">Desde 2009</p>
              <p className="text-xs text-brand-green-500">Confiança & Cuidado</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
