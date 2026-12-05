import "./Ticker.css";

/** Endless horizontal ticker. Content is duplicated once for a seamless loop. */
export default function Ticker({ items }) {
  const row = (hidden) => (
    <ul className="ticker-row" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t}>
          <span className="ticker-dot" aria-hidden="true" />
          {t}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="ticker" role="region" aria-label="Highlights">
      <div className="ticker-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
