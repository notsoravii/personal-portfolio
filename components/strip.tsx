import { Fragment } from "react";

export type Said = { text: string; name: string; role: string; href?: string };

function Row({ items, mark, reverse }: { items: Said[]; mark: string; reverse?: boolean }) {
  // The second copy only makes the loop seamless, so it is hidden from readers and the keyboard.
  return (
    <div className={reverse ? "strip reverse" : "strip"}>
      {[false, true].map((copy) => (
        <ul key={String(copy)} inert={copy}>
          {items.map((s) => (
            <li key={s.text}>
              <a href={s.href}>
                <blockquote>
                  “{s.text.split(mark).map((part, i) => <Fragment key={i}>{i > 0 && <mark>{mark}</mark>}{part}</Fragment>)}”
                </blockquote>
                <strong>{s.name}</strong>
                <span>{s.role}</span>
              </a>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export function Strips({ said, credits, mark }: { said: Said[]; credits: Said[]; mark: string }) {
  return (
    <div className="strips">
      <label><input type="checkbox" /> Pause</label>
      <Row items={said} mark={mark} />
      <Row items={credits} mark={mark} reverse />
    </div>
  );
}
