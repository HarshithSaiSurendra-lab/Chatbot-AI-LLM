interface SectionLabelProps {
  number: string;
  title: string;
}

export function SectionLabel({ number, title }: SectionLabelProps) {
  return (
    <div className="text-label flex items-center gap-2 mb-4">
      <span>[{number}]</span>
      <span>{title}</span>
    </div>
  );
}
