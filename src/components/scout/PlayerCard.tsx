import { Link } from "react-router-dom";
import type { Player } from "../../types/player";
import { calculateAge } from "../../utils/playerUtils";
import { buildPlayerRoute } from "../../utils/playerRoute";
import ShortlistButton from "../shortlist/ShortlistButton";

type Props = {
  player: Player;
};

export default function PlayerCard({ player }: Props) {
  const playerRoute = buildPlayerRoute({
    playerId: player.id,
    playerName: player.name,
    leagueCode: player.leagueCode,
  });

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
      "
    >
      <Link
        to={playerRoute}
        className="block rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400"
      >
        <h2 className="text-lg font-semibold">{player.name}</h2>

        <div className="mt-4 space-y-2 text-sm text-zinc-400">
          <p>{player.position}</p>

          <p>{player.nationality}</p>

          <p>Age: {calculateAge(player.dateOfBirth)}</p>

          <p>{player.currentTeam}</p>
        </div>
      </Link>

      <ShortlistButton type="player" item={player} />
    </article>
  );
}
