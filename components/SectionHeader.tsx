type SectionHeaderProps = {
  title: string;
  number: string;
};

export const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

export function SectionHeader({ title, number }: SectionHeaderProps) {
  return (
    <div className="section-header">
      <span className="section-number" aria-hidden="true">
        {number}
      </span>
      <h2 className="section-heading">{title}</h2>
    </div>
  );
}
