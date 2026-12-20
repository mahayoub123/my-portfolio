interface SectionTitleProps {
  eyebrow: string;
  title: string;
  description?: string;
}

const SectionTitle = ({ eyebrow, title, description }: SectionTitleProps) => {
  return (
    <div className="mb-12 max-w-3xl">
      <span className="mb-3 block text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
        {eyebrow}
      </span>

      <h2 className="mb-5 text-3xl font-bold tracking-tight text-[var(--text-primary)] transition-colors duration-300 sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="max-w-2xl text-base leading-8 text-[var(--text-secondary)] transition-colors duration-300 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;
