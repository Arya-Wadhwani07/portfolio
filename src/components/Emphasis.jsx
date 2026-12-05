/** Renders text where **phrases** are highlighted, without dangerouslySetInnerHTML. */
export default function Emphasis({ text }) {
  const parts = text.split("**");
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong className="hl" key={i}>
        {part}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}
