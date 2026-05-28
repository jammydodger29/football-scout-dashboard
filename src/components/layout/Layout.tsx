import type { ReactNode } from "react";
import Navigation from "../navigation/navigation";

type Props = {
  children: ReactNode;
};

export default function Layout({ children }: Props) {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Navigation />

      <main className="mx-auto max-w-7xl p-4">
        {children}
      </main>
    </div>
  );
}