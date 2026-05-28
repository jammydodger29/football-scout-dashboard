import { NavLink } from "react-router-dom";

export default function Navigation() {
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded px-3 py-2 transition ${
      isActive ? "bg-green-600 text-white" : "text-zinc-300 hover:bg-zinc-800"
    }`;

  return (
    <header className="border-b border-zinc-800 bg-zinc-900">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between p-4"
        aria-label="Main navigation"
      >
        <h1 className="text-xl font-bold text-green-500">ScoutView</h1>

        <div className="flex gap-2">
          <NavLink to="/" className={navLinkClass}>
            Dashboard
          </NavLink>

          <NavLink to="/scout" className={navLinkClass}>
            Scout
          </NavLink>

          {/* <NavLink to="/teams" className={navLinkClass}>
            Analysis
          </NavLink> */}
          <NavLink to="/shortlist" className={navLinkClass}>
            Shortlist
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
