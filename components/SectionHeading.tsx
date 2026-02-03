interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold text-emerald-800 sm:text-3xl">{title}</h2>
      {subtitle && (
        <p className="mt-2 text-emerald-600 max-w-2xl mx-auto">{subtitle}</p>
      )}
    </div>
  );
}
