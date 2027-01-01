"use client";

import { useEffect, useRef, useState } from "react";
import { toggleTheme } from "./theme-toggle";

type Item = { label: string; group: string; href: string };

export function Palette({ items }: { items: Item[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const q = query.trim().toLowerCase();
  const found = [...items, { label: "Switch theme", group: "Action", href: "" }].filter((i) =>
    `${i.label} ${i.group}`.toLowerCase().includes(q),
  );

  function open() {
    setQuery("");
    setActive(0);
    dialog.current?.showModal();
  }

  function run(item: Item | undefined) {
    if (!item) return;
    dialog.current?.close();
    if (!item.href) toggleTheme();
    else if (item.href.startsWith("http")) window.open(item.href, "_blank", "noopener");
    else location.href = item.href;
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else open();
      }
    }
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  function onInputKey(e: React.KeyboardEvent) {
    const step = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (step && found.length) {
      e.preventDefault();
      const next = (active + step + found.length) % found.length;
      setActive(next);
      document.getElementById(`cmd-${next}`)?.scrollIntoView({ block: "nearest" });
    }
    if (e.key === "Enter") run(found[active]);
  }

  return (
    <>
      <button className="search" onClick={open} aria-label="Search this page">
        <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="7" cy="7" r="4.75" />
          <path d="m10.5 10.5 3.5 3.5" />
        </svg>
        <kbd>Ctrl</kbd>
        <kbd>K</kbd>
      </button>
      <dialog ref={dialog} className="palette" aria-label="Search" onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        <div>
          <input
            autoFocus
            role="combobox"
            aria-expanded="true"
            aria-controls="cmd-list"
            aria-activedescendant={found.length ? `cmd-${active}` : undefined}
            aria-label="Search"
            placeholder="Search…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onInputKey}
          />
          <ul id="cmd-list" role="listbox" aria-label="Results">
            {found.map((item, i) => (
              <li
                key={item.group + item.label}
                id={`cmd-${i}`}
                role="option"
                aria-selected={i === active}
                onPointerMove={() => setActive(i)}
                onClick={() => run(item)}
              >
                {item.label} <span className="dim">{item.group}</span>
              </li>
            ))}
          </ul>
          {!found.length && <p className="dim">Nothing matches “{query}”.</p>}
        </div>
      </dialog>
    </>
  );
}
