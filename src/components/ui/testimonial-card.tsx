import type { Testimonial } from '@/types';

type TestimonialCardProps = {
  testimonial: Testimonial;
};

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="flex flex-col gap-5 rounded-3xl bg-cream-100 p-8 ring-1 ring-cream-200">
      {/* Large opening quote mark — the signature editorial element */}
      <div
        className="font-display text-8xl leading-none text-brand-green-300 select-none -mb-2"
        aria-hidden="true"
      >
        &ldquo;
      </div>

      <p className="text-sm leading-relaxed text-brand-green-700">
        {testimonial.quote}
      </p>

      <div
        className="flex gap-1"
        role="img"
        aria-label={`Avaliação: ${testimonial.rating} de 5 estrelas`}
      >
        {Array.from({ length: 5 }, (_, i) => (
          <span
            key={i}
            className={`text-sm ${i < testimonial.rating ? 'text-amber-warm' : 'text-cream-200'}`}
            aria-hidden="true"
          >
            ★
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-center gap-3 border-t border-cream-200 pt-5">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-green-500 font-display text-base font-bold text-white"
          aria-hidden="true"
        >
          {testimonial.authorName.charAt(0)}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-bold text-brand-green-900 truncate">{testimonial.authorName}</p>
          <p className="text-xs text-brand-green-500 truncate">
            {testimonial.petName} · {testimonial.petType}
          </p>
        </div>
      </div>
    </div>
  );
}
