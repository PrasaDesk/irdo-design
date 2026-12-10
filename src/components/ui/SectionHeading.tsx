import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  id?: string;
  as?: "h1" | "h2";
  className?: string;
};

export function SectionHeading({ eyebrow, title, lead, id, as: Tag = "h2", className = "" }: Props) {
  return (
    <header className={className}>
      <p className="eyebrow">{eyebrow}</p>
      <Tag
        id={id}
        className="h-display mt-5 text-[clamp(2rem,5vw,3rem)] leading-[1.08] tracking-[-0.02em]"
      >
        {title}
      </Tag>
      {lead ? <p className="text-muted mt-4 max-w-[640px] text-lg leading-relaxed">{lead}</p> : null}
    </header>
  );
}
