import type { ElementType } from "react";

// Heading whose words rise out of a mask (animated by <Motion />). Screen readers get the plain text.
export default function Words({ text, as: Tag = "h2", className }: { text: string; as?: ElementType; className?: string }) {
  return (
    <Tag className={className} data-words aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span className="w" key={i} aria-hidden="true">
          <span className="wi">{w}</span>
        </span>
      ))}
    </Tag>
  );
}
