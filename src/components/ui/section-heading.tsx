type SectionHeadingProps = {
  eyebrow?: string;
  heading: string;
  subheading?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
};

export default function SectionHeading({
  eyebrow,
  heading,
  subheading,
  align = 'center',
  theme = 'light',
}: SectionHeadingProps) {
  const isCenter = align === 'center';
  const isDark = theme === 'dark';

  return (
    <div className={`flex flex-col gap-3 ${isCenter ? 'items-center text-center' : 'items-start text-left'}`}>
      {eyebrow && (
        <span className={`text-xs font-semibold uppercase tracking-widest ${isDark ? 'text-brand-green-300' : 'text-brand-green-500'}`}>
          {eyebrow}
        </span>
      )}
      <h2 className={`font-display text-3xl font-bold sm:text-4xl lg:text-5xl ${isDark ? 'text-cream-50' : 'text-brand-green-900'}`}>
        {heading}
      </h2>
      {subheading && (
        <p className={`text-base leading-relaxed ${isCenter ? 'max-w-2xl' : 'max-w-lg'} ${isDark ? 'text-brand-green-300' : 'text-brand-green-700'}`}>
          {subheading}
        </p>
      )}
    </div>
  );
}
