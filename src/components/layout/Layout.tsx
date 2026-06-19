import type { ReactNode } from "react";
import Navigation from "../navigation/Navigation";

type Props = {
  children: ReactNode;
};

export default function Layout({ children }: Props) {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-zinc-100 focus:px-3 focus:py-2 focus:text-zinc-950"
      >
        Skip to main content
      </a>

      <Navigation />

      <main
        id="main-content"
        role="main"
        aria-label="Main content"
        tabIndex={-1}
        className="mx-auto max-w-7xl p-4"
      >
        {children}
      </main>
    </div>
  );
}
