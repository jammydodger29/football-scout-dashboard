import { NavLink } from "react-router-dom";

export default function Navigation() {
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded px-3 py-2 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400 ${
      isActive ? "bg-green-600 text-white" : "text-zinc-300 hover:bg-zinc-800"
    }`;

  return (
    <header className="border-b border-zinc-800 bg-zinc-900">
      <nav
        role="navigation"
        className="mx-auto flex max-w-7xl items-center justify-between p-4"
        aria-label="Primary"
      >
        <h1 className="text-xl font-bold text-green-500">
          <NavLink
            to="/"
            className="rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400"
          >
            ScoutView
          </NavLink>
        </h1>

        <div className="flex gap-2">
          <NavLink to="/" className={navLinkClass}>
            Dashboard
          </NavLink>

          <NavLink to="/scout" className={navLinkClass}>
            Scout
          </NavLink>

          <NavLink to="/shortlist" className={navLinkClass}>
            Shortlist
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
