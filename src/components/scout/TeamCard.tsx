import type { Team } from "../../types/team";
import { Link } from "react-router-dom";
import ShortlistButton from "../shortlist/ShortlistButton";

type Props = {
  team: Team;
};

export default function TeamCard({ team }: Props) {
  return (
    <article
      className="
        rounded-xl
        border
        border-zinc-800
        bg-zinc-900
        p-4
        transition
        hover:border-green-500
        hover:shadow-lg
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

        <h3 className="text-lg font-semibold">{team.name}</h3>

        <div className="mt-3 space-y-1 text-sm text-zinc-400">
          <p>
            <span className="font-medium text-zinc-200">Founded:</span>{" "}
            {team.founded}
          </p>

          <p className="flex items-center gap-1">
            <span className="font-medium text-zinc-200 shrink-0">Venue:</span>

            <span className="truncate">{team.venue}</span>
          </p>

          <p>
            <span className="font-medium text-zinc-200">Code:</span> {team.tla}
          </p>
        </div>
      </Link>

      <ShortlistButton type="team" item={team} />
    </article>
  );
}
