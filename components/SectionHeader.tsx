type SectionHeaderProps = {
  title: string;
};

export const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

export function SectionHeader({ title }: SectionHeaderProps) {
  return (
    <div className="section-header">
      <h2 className="section-heading">{title}</h2>
    </div>
  );
}
