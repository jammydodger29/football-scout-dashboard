import { useState } from "react";
import ScoutFilters from "../components/scout/ScoutFilters";
import TeamCard from "../components/scout/TeamCard";
import TeamSkeleton from "../components/scout/TeamSkeleton";
import { getLeagueName } from "../utils/leagueUtils";
import { useGetTeamsByCompetitionQuery } from "../api/footballApi";
import ScoutTypeToggle from "../components/scout/ScoutTypeToggle";
import { playerOrClub } from "../utils/generalUtils";
import PlayerCard from "../components/scout/PlayerCard";
import { flattenPlayers } from "../utils/playerUtils";
import { useAppSelector } from "../hooks";
import type { Player } from "../types/player";
import type { Team } from "../types/team";
import PlayerSkeleton from "../components/scout/PlayerSkeleton";

type TeamWithSquad = Team & {
  squad?: Player[];
};

export default function ScoutPage() {
  const { search, sort, league, mode } = useAppSelector((state) => state.scout);

  const { data, isLoading, isFetching, error } =
    useGetTeamsByCompetitionQuery(league);

  const teams: TeamWithSquad[] =
    (data as { teams?: TeamWithSquad[] } | undefined)?.teams ?? [];

  const filteredTeams = teams
    .filter((team) => team.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      switch (sort) {
        case "name-desc":
          return b.name.localeCompare(a.name);

        case "founded-asc":
          return a.founded - b.founded;

        case "founded-desc":
          return b.founded - a.founded;

        default:
          return a.name.localeCompare(b.name);
      }
    });

  const allPlayers = flattenPlayers(teams, league);

  const filteredPlayers = allPlayers
    .filter((player) =>
      player.name.toLowerCase().includes(search.toLowerCase()),
    )
    .sort((a, b) => a.name.localeCompare(b.name));

  const PLAYERS_PER_PAGE = 12;

  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(filteredPlayers.length / PLAYERS_PER_PAGE);

  const safeTotalPages = Math.max(totalPages, 1);

  const effectiveCurrentPage = Math.min(currentPage, safeTotalPages);

  const paginatedPlayers = filteredPlayers.slice(
    (effectiveCurrentPage - 1) * PLAYERS_PER_PAGE,
    effectiveCurrentPage * PLAYERS_PER_PAGE,
  );

  return (
    <section aria-busy={isLoading || isFetching}>
      <header className="flex flex-row items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold">Scout Search</h2>
          <p className="mt-2 text-zinc-400">
            Analyse and scout {getLeagueName(league)} {playerOrClub(mode)}.
          </p>
        </div>

        <ScoutTypeToggle />
      </header>

      <ScoutFilters />

      {(isLoading || isFetching) && mode === "teams" && (
        <div
          className="
        grid
        gap-4

        sm:grid-cols-2
        lg:grid-cols-3
        xl:grid-cols-4
      "
          role="status"
          aria-live="polite"
          aria-label="Loading teams"
        >
          {Array.from({ length: 8 }).map((_, index) => (
            <TeamSkeleton key={index} />
          ))}
        </div>
      )}

      {error && (
        <div
          className="
            rounded-xl
            border
            border-red-500/20
            bg-red-500/10
            p-4
            text-red-300
          "
          role="alert"
        >
          Failed to load scout data.
        </div>
      )}

      {!isLoading && !error && (
        <>
          <p className="mb-4 text-sm text-zinc-500" role="status" aria-live="polite">
            Showing{" "}
            {mode === "teams" ? filteredTeams.length : filteredPlayers.length}{" "}
            {playerOrClub(mode)}{" "}
          </p>

          {!isFetching && !isLoading && mode === "teams" && (
            <div
              className="
        grid
        gap-4

        sm:grid-cols-2
        lg:grid-cols-3
        xl:grid-cols-4
      "
            >
              {filteredTeams.map((team) => (
                <TeamCard key={team.id} team={team} />
              ))}
            </div>
          )}

          {(isLoading || isFetching) && mode === "players" && (
            <div
              className="
        grid
        gap-4

        sm:grid-cols-2
        lg:grid-cols-3
        xl:grid-cols-4
      "
            role="status"
            aria-live="polite"
            aria-label="Loading players"
        >
              {Array.from({ length: 8 }).map((_, index) => (
                <PlayerSkeleton key={index} />
              ))}
            </div>
          )}

          {!isFetching && !isLoading && mode === "players" && (
            <div
              className="
        grid
        gap-4

        sm:grid-cols-2
        lg:grid-cols-3
        xl:grid-cols-4
      "
            >
              {paginatedPlayers.map((player) => (
                <PlayerCard key={player.id} player={player} />
              ))}

              {mode === "players" && totalPages > 1 && (
                <div className="mt-8 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    aria-label="Go to previous players page"
                    onClick={() =>
                      setCurrentPage((prev) => Math.max(prev - 1, 1))
                    }
                    disabled={effectiveCurrentPage === 1}
                    className="
        rounded-lg
        border
        border-zinc-700
        px-4
        py-2
        text-sm
        transition
        disabled:cursor-not-allowed
        disabled:opacity-50
        hover:bg-zinc-800
        focus-visible:outline
        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-green-400
      "
                  >
                    Previous
                  </button>

                  <span className="text-sm text-zinc-400" aria-live="polite">
                    Page {effectiveCurrentPage} of {totalPages}
                  </span>

                  <button
                    type="button"
                    aria-label="Go to next players page"
                    onClick={() =>
                      setCurrentPage((prev) =>
                        Math.min(prev + 1, safeTotalPages),
                      )
                    }
                    disabled={effectiveCurrentPage === totalPages}
                    className="
        rounded-lg
        border
        border-zinc-700
        px-4
        py-2
        text-sm
        transition
        disabled:cursor-not-allowed
        disabled:opacity-50
        hover:bg-zinc-800
        focus-visible:outline
        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-green-400
      "
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          )}
        </>
      )}
    </section>
  );
}
