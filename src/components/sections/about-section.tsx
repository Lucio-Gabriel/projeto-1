import SectionHeading from '@/components/ui/section-heading';

const STATS = [
  { value: '500+', label: 'Clientes Felizes' },
  { value: '15+', label: 'Anos de Cuidado' },
  { value: '4', label: 'Serviços' },
  { value: '98%', label: 'Satisfação' },
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-brand-green-900 text-cream-50">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-8">
        <div className="flex flex-col items-center gap-16 lg:flex-row">

          {/* Visual side */}
          <div className="relative w-full flex-1">
            <div className="relative mx-auto aspect-square max-w-sm overflow-hidden rounded-3xl bg-brand-green-500 shadow-2xl lg:mx-0 flex items-center justify-center">
              <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none" aria-hidden="true">
                <span className="text-[14rem] opacity-10">🐾</span>
              </div>
              <span className="relative text-8xl" role="img" aria-label="Cachorro feliz">🐶</span>
            </div>
            {/* Floating year badge */}
            <div className="absolute -bottom-4 left-6 lg:-right-6 lg:left-auto lg:bottom-8 rounded-2xl bg-amber-warm px-5 py-3 shadow-xl">
              <p className="font-display text-xl font-bold text-brand-green-900 leading-none">2009</p>
              <p className="text-xs font-semibold text-brand-green-900/70 mt-0.5">Fundada em</p>
            </div>
          </div>

          {/* Text side */}
          <div className="flex flex-1 flex-col gap-8 pt-8 lg:pt-0">
            <SectionHeading
              eyebrow="Sobre nós"
              heading="Mais que um Pet Shop — Somos Família"
              align="left"
              theme="dark"
            />
            <p className="text-base leading-relaxed text-brand-green-300">
              A Harmonic Crescent Pet nasceu de uma crença simples: todo animal merece ser tratado
              com o mesmo amor que daríamos à nossa própria família. Desde 2009, construímos uma
              comunidade de tutores que confiam a nós os companheiros que mais importam. Nossa equipe
              de especialistas em tosa, veterinários e profissionais de cuidados trabalha unida para
              oferecer atendimento completo e compassivo sob o mesmo teto.
            </p>

            <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col items-center rounded-2xl bg-brand-green-700/50 p-5 text-center ring-1 ring-brand-green-700"
                >
                  <dt className="font-display text-3xl font-bold text-brand-green-300">{stat.value}</dt>
                  <dd className="mt-1 text-xs text-brand-green-300/70">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
