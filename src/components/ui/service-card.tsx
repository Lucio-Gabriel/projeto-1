import type { Service } from '@/types';

export type ServiceCardVariant = 'dark' | 'mid' | 'light' | 'warm';

type ServiceCardProps = {
  service: Service;
  variant?: ServiceCardVariant;
};

const VARIANT_STYLES: Record<
  ServiceCardVariant,
  { card: string; icon: string; title: string; desc: string }
> = {
  dark: {
    card: 'bg-brand-green-900',
    icon: 'bg-brand-green-700 text-brand-green-300',
    title: 'text-cream-50',
    desc: 'text-brand-green-300',
  },
  mid: {
    card: 'bg-brand-green-700',
    icon: 'bg-brand-green-500 text-cream-50',
    title: 'text-cream-50',
    desc: 'text-brand-green-100',
  },
  light: {
    card: 'bg-brand-green-100',
    icon: 'bg-brand-green-500 text-cream-50',
    title: 'text-brand-green-900',
    desc: 'text-brand-green-700',
  },
  warm: {
    card: 'bg-amber-warm',
    icon: 'bg-brand-green-900 text-amber-warm',
    title: 'text-brand-green-900',
    desc: 'text-brand-green-700',
  },
};

export default function ServiceCard({ service, variant = 'light' }: ServiceCardProps) {
  const styles = VARIANT_STYLES[variant];

  return (
    <div
      className={`flex flex-col gap-5 rounded-3xl p-8 transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl ${styles.card}`}
    >
      <div
        className={`flex h-12 w-12 items-center justify-center rounded-2xl text-xl ${styles.icon}`}
        aria-hidden="true"
      >
        {service.icon}
      </div>
      <div className="flex flex-col gap-2">
        <h3 className={`text-lg font-bold ${styles.title}`}>{service.title}</h3>
        <p className={`text-sm leading-relaxed ${styles.desc}`}>{service.description}</p>
      </div>
    </div>
  );
}
