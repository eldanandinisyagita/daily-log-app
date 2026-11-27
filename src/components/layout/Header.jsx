import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../../assets/logo.svg";

const navigationItems = [
  { to: "/history/day", label: "Task perday" },
  { to: "/history/week", label: "Task Perweek" },
  { to: "/history/month", label: "Task Permonth" },
  { to: "/stats", label: "Task graphic" },
  { to: "/deadlines", label: "Deadline Notes" },
];

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header
      className="flex flex-wrap items-center justify-between gap-y-4 border-b border-line px-6 py-5 text-ivory md:px-[60px]"
      onKeyDown={(event) => {
        if (event.key === "Escape") setIsMenuOpen(false);
      }}
    >
      <Link
        to="/"
        className="brand"
        aria-label="Gita's daily log"
        onClick={() => setIsMenuOpen(false)}
      >
        <img src={logo} alt="Gita's daily log" className="brand-logo" />
      </Link>

      <button
        type="button"
        className="grid size-10 place-items-center rounded-lg border border-line text-ivory transition hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral min-[901px]:hidden"
        aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isMenuOpen}
        aria-controls="primary-navigation"
        onClick={() => setIsMenuOpen((open) => !open)}
      >
        <svg
          aria-hidden="true"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        >
          {isMenuOpen ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>

      <nav
        id="primary-navigation"
        className={`${isMenuOpen ? "block" : "hidden"} w-full border-t border-line pt-4 min-[901px]:block min-[901px]:w-auto min-[901px]:border-0 min-[901px]:pt-0`}
        aria-label="Main navigation"
      >
        <ul className="flex flex-col gap-4 whitespace-nowrap text-sm min-[901px]:flex-row min-[901px]:gap-9 min-[901px]:text-base">
          {navigationItems.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  isActive ? "font-medium text-coral" : "text-ivory transition hover:text-coral"
                }
                onClick={() => setIsMenuOpen(false)}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Header;