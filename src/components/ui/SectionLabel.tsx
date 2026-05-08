"use client";
interface SectionLabelProps {
  text: string;
}

/**
 * Monospaced section label with accent line prefix.
 */
export default function SectionLabel({ text }: SectionLabelProps) {
  return <p className="section-label">{text}</p>;
}

