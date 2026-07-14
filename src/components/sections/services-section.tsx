import { SERVICES } from '@/lib/content';
import SectionHeading from '@/components/ui/section-heading';
import ServiceCard, { type ServiceCardVariant } from '@/components/ui/service-card';

const CARD_VARIANTS: ServiceCardVariant[] = ['dark', 'mid', 'light', 'warm'];

export default function ServicesSection() {
  return (
    <section id="services" className="bg-cream-50">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-8">
        <SectionHeading
          eyebrow="O que oferecemos"
          heading="Cuidado Completo para Seu Pet"
          subheading="Do banho à consulta veterinária, tudo que seu animal precisa com carinho e profissionalismo."
        />
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.id} service={service} variant={CARD_VARIANTS[i]} />
          ))}
        </div>
      </div>
    </section>
  );
}
