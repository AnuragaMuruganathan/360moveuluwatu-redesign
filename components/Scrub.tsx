import type { ElementType } from "react";

// Statement text that lights up word by word as it scrolls into place (animated by <Motion />).
// The words stay in the text, so screen readers and search engines read it normally.
export default function Scrub({ text, as: Tag = "h2", className }: { text: string; as?: ElementType; className?: string }) {
  const words = text.split(" ");
  return (
    <Tag className={["scrub", className].filter(Boolean).join(" ")} data-scrub>
      {words.map((w, i) => (
        <span className="w" key={i}>
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
