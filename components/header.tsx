import Link from "next/link";
import { user } from "../lib/data";
import { ThemeToggle } from "./theme-toggle";

export function Header({ href, label, children }: { href: string; label: string; children?: React.ReactNode }) {
  return (
    <header className="line top">
      <div className="frame">
        <Link href={href} className="logo" aria-label={`${user.name}, ${label}`}>
          <svg viewBox="0 0 9 5" width="45" height="25" aria-hidden="true">
            <path fill="currentColor" d="M0 0h3v1H1v1h2v1H1v2H0zM3 1h1v1H3zM2 3h1v1H2zM3 4h1v1H3zM5 0h3v1H6v1h2v1H6v2H5zM8 1h1v1H8z" />
          </svg>
        </Link>
        {children}
        <ThemeToggle />
      </div>
    </header>
  );
}
