import { Link } from "react-router-dom";
import { calculateAge } from "../../utils/playerUtils";
import { buildPlayerRoute } from "../../utils/playerRoute";

type Player = {
  id: number;
  name: string;
  position: string;
  nationality: string;
  dateOfBirth: string;
};

type Props = {
  players: Player[];
  leagueCode?: string;
};

export default function SquadTable({
  players,
  leagueCode,
}: Props) {
  return (
    <div
      className="
        overflow-x-auto
        rounded-xl
        border
        border-zinc-800
        bg-zinc-900
      "
    >
      <table className="min-w-full">
        <thead className="bg-zinc-800">
          <tr>
            <th className="px-4 py-3 text-left">Player</th>

            <th className="px-4 py-3 text-left">Position</th>

            <th className="px-4 py-3 text-left">Nationality</th>

            <th className="px-4 py-3 text-left">Age</th>
          </tr>
        </thead>

        <tbody>
          {players.map((player) => (
            <tr
              key={player.id}
              className="
                border-t
                border-zinc-800
              "
            >
              <td className="px-4 py-3">
                <Link
                  to={buildPlayerRoute({
                    playerId: player.id,
                    playerName: player.name,
                    leagueCode,
                  })}
                  className="
      text-green-400
      rounded
      transition

      hover:text-green-300
      focus-visible:outline
      focus-visible:outline-2
      focus-visible:outline-offset-2
      focus-visible:outline-green-400
    "
                >
                  {player.name}
                </Link>
              </td>

              <td className="px-4 py-3">{player.position}</td>

              <td className="px-4 py-3">{player.nationality}</td>

              <td className="px-4 py-3">{calculateAge(player.dateOfBirth)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
