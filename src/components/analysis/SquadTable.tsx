import { Link } from "react-router-dom";

type Player = {
  id: number;
  name: string;
  position: string;
  nationality: string;
  dateOfBirth: string;
};

type Props = {
  players: Player[];
};

const calculateAge = (dateOfBirth: string) => {
  const today = new Date();

  const birthDate = new Date(dateOfBirth);

  let age = today.getFullYear() - birthDate.getFullYear();

  const monthDifference = today.getMonth() - birthDate.getMonth();

  if (
    monthDifference < 0 ||
    (monthDifference === 0 && today.getDate() < birthDate.getDate())
  ) {
    age--;
  }

  return age;
};

export default function SquadTable({ players }: Props) {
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
                  to={`/players/${player.id}`}
                  className="
      text-green-400
      transition

      hover:text-green-300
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
