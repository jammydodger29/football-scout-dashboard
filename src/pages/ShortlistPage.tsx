import { Link } from "react-router-dom";

import { useAppSelector } from "../hooks";
import ShortlistButton from "../components/shortlist/ShortlistButton";

export default function ShortlistPage() {
  const teams = useAppSelector(
    (state) => state.shortlist.teams
  );

  return (
    <section>
      <header className="mb-8">
        <h1 className="text-3xl font-bold">
          Scout Shortlist
        </h1>

        <p className="mt-2 text-zinc-400">
          Saved scouting targets.
        </p>
      </header>

      {teams.length === 0 && (
        <div
          className="
            rounded-xl
            border
            border-zinc-800
            bg-zinc-900
            p-8
            text-zinc-400
          "
        >
          No shortlisted teams yet.
        </div>
      )}

      <div
        className="
          grid
          gap-4

          sm:grid-cols-2
          lg:grid-cols-3
        "
      >
        {teams.map((team) => (
          <Link
            key={team.id}
            to={`/teams/${team.id}`}
            className="
              rounded-xl
              border
              border-zinc-800
              bg-zinc-900
              p-4
              transition

              hover:border-green-500
            "
          >
            <img
              src={team.crest}
              alt={`${team.name} crest`}
              className="mb-4 h-16 w-16 object-contain"
            />

            <h2 className="text-lg font-semibold">
              {team.name}
            </h2>

            <p className="text-zinc-400">
              {team.venue}
            </p>

            <ShortlistButton team={team} />
          </Link>
        ))}
      </div>
    </section>
  );
}