"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { item, List } from "./motion";

export type Pull = { repo: string; number: number; text: string; credit?: string; tag?: string };

const bar = { hide: { scaleY: 0 }, show: { scaleY: 1, transition: { duration: 0.6, delay: 0.15 } } };
const pop = {
  hide: { opacity: 0, scale: 0.6 },
  show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 420, damping: 20, delay: 0.25 } },
} as const;

// The headings count every pull request, also when `limit` shows only the first few.
export function Pulls({ merged, open, limit }: { merged: Pull[]; open: Pull[]; limit?: number }) {
  const [active, setActive] = useState<string | null>(null);

  function row(p: Pull, isMerged: boolean) {
    const id = `${p.repo}#${p.number}`;
    return (
      <motion.li key={id} data-reveal variants={item} onPointerEnter={() => setActive(id)}>
        {active === id && (
          <motion.span className="pull-hover" layoutId="pull-hover" transition={{ type: "spring", stiffness: 500, damping: 42 }} />
        )}
        <a href={`https://github.com/${p.repo}/pull/${p.number}`} onFocus={() => setActive(id)}>
          <span>{p.text}</span>
          <code>{id.split("/")[1]}{isMerged && `, ${p.credit}`}</code>
          {isMerged ? (
            <motion.em className="badge" data-reveal variants={pop}>
              <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <circle cx="4" cy="3.5" r="1.75" />
                <circle cx="4" cy="12.5" r="1.75" />
                <circle cx="12" cy="8.5" r="1.75" />
                <path d="M4 5.25v5.5M4 5.25c0 2 2.5 3.25 6.25 3.25" />
              </svg>
              Merged
            </motion.em>
          ) : (
            <em>{p.tag}</em>
          )}
        </a>
        {isMerged && <motion.i className="pull-bar" data-reveal variants={bar} aria-hidden="true" />}
      </motion.li>
    );
  }

  return (
    <div className="pulls" onPointerLeave={() => setActive(null)}>
      <h3 className="merged-title">Merged <span>{merged.length}</span></h3>
      <List className="merged">{merged.slice(0, limit).map((p) => row(p, true))}</List>
      {open.length > 0 && (
        <>
          <h3>In review <span>{open.length}</span></h3>
          <List>{open.slice(0, limit).map((p) => row(p, false))}</List>
        </>
      )}
    </div>
  );
}
