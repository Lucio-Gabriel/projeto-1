import { TESTIMONIALS } from '@/lib/content';
import SectionHeading from '@/components/ui/section-heading';
import TestimonialCard from '@/components/ui/testimonial-card';

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-cream-50">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-8">
        <SectionHeading
          eyebrow="Depoimentos"
          heading="O que nossos clientes dizem"
          subheading="Nada nos deixa mais orgulhosos do que ver pets felizes e tutores satisfeitos."
        />
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}
