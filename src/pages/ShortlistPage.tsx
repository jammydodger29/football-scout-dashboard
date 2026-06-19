import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useAppSelector } from "../hooks";
import { calculateAge } from "../utils/playerUtils";
import { buildPlayerRoute } from "../utils/playerRoute";
import ShortlistButton from "../components/shortlist/ShortlistButton";

export default function ShortlistPage() {
  const teams = useAppSelector((state) => state.shortlist.teams);

  const players = useAppSelector((state) => state.shortlist.players);

  const [searchQuery, setSearchQuery] = useState("");

  const [typeFilter, setTypeFilter] = useState<"all" | "teams" | "players">(
    "all",
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredTeams = useMemo(
    () =>
      teams.filter((team) => {
        if (typeFilter === "players") {
          return false;
        }

        if (!normalizedQuery) {
          return true;
        }

        return [team.name, team.venue, team.shortName, team.tla]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);
      }),
    [teams, typeFilter, normalizedQuery],
  );

  const filteredPlayers = useMemo(
    () =>
      players.filter((player) => {
        if (typeFilter === "teams") {
          return false;
        }

        if (!normalizedQuery) {
          return true;
        }

        return [
          player.name,
          player.position,
          player.nationality,
          player.currentTeam ?? "",
        ]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);
      }),
    [players, typeFilter, normalizedQuery],
  );

  const hasNoShortlist = teams.length === 0 && players.length === 0;

  const hasNoFilteredResults =
    !hasNoShortlist &&
    filteredTeams.length === 0 &&
    filteredPlayers.length === 0;

  return (
    <section>
      <header className="mb-8">
        <h1 className="text-3xl font-bold">Scout Shortlist</h1>

        <p className="mt-2 text-zinc-400">Saved scouting targets.</p>
      </header>

      <section className="mb-6 flex flex-col gap-4 rounded-xl border border-zinc-800 bg-zinc-900 p-4 md:flex-row">
        <div className="flex-1">
          <label
            htmlFor="shortlist-search"
            className="mb-2 block text-sm font-medium"
          >
            Search Shortlist
          </label>

          <input
            id="shortlist-search"
            type="text"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search shortlisted players and teams..."
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2 text-white outline-none focus:border-green-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400"
          />
        </div>

        <div className="w-full md:w-64">
          <label
            htmlFor="shortlist-type"
            className="mb-2 block text-sm font-medium"
          >
            Type
          </label>

          <select
            id="shortlist-type"
            value={typeFilter}
            onChange={(event) =>
              setTypeFilter(event.target.value as "all" | "teams" | "players")
            }
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-2 text-white outline-none focus:border-green-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400"
          >
            <option value="all">All</option>
            <option value="teams">Teams</option>
            <option value="players">Players</option>
          </select>
        </div>
      </section>

      {hasNoShortlist && (
        <div
          className="
            rounded-xl
            border
            border-zinc-800
            bg-zinc-900
            p-8
            text-zinc-400
          "
          role="status"
          aria-live="polite"
        >
          No shortlisted teams or players yet.
        </div>
      )}

      {hasNoFilteredResults && (
        <div
          className="
            rounded-xl
            border
            border-zinc-800
            bg-zinc-900
            p-8
            text-zinc-400
          "
          role="status"
          aria-live="polite"
        >
          No shortlist matches your current filters.
        </div>
      )}

      {filteredTeams.length > 0 && (
        <>
          <h2 className="mb-4 text-2xl font-semibold">Teams</h2>
          <div
            className="
              grid
              gap-4
              mb-8

              sm:grid-cols-2
              lg:grid-cols-3
            "
          >
            {filteredTeams.map((team) => (
              <article
                key={team.id}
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
                <Link
                  to={`/teams/${team.id}`}
                  className="block rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400"
                >
                  <img
                    src={team.crest}
                    alt={`${team.name} crest`}
                    className="mb-4 h-16 w-16 object-contain"
                  />

                  <h2 className="text-lg font-semibold">{team.name}</h2>

                  <p className="text-zinc-400">{team.venue}</p>
                </Link>

                <ShortlistButton type="team" item={team} />
              </article>
            ))}
          </div>
        </>
      )}

      {filteredPlayers.length > 0 && (
        <>
          <h2 className="mb-4 text-2xl font-semibold">Players</h2>
          <div
            className="
              grid
              gap-4

              sm:grid-cols-2
              lg:grid-cols-3
            "
          >
            {filteredPlayers.map((player) => (
              <article
                key={player.id}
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
                <Link
                  to={buildPlayerRoute({
                    playerId: player.id,
                    playerName: player.name,
                    leagueCode: player.leagueCode,
                  })}
                  className="block rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400"
                >
                  <h2 className="text-lg font-semibold">{player.name}</h2>

                  <p className="text-zinc-400">{player.position}</p>

                  <p className="text-zinc-400">{player.nationality}</p>

                  <p className="text-zinc-400">
                    Age: {calculateAge(player.dateOfBirth)}
                  </p>

                  <p className="text-zinc-400">{player.currentTeam}</p>
                </Link>

                <ShortlistButton type="player" item={player} />
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
