import type { Player } from "../types/player";

export const flattenPlayers = (
  teams: Array<{
    id: number;
    name: string;
    squad?: Player[];
  }>,
  leagueCode?: string,
): Player[] => {
  return teams.flatMap((team) =>
    (team.squad || []).map(
      (player) => ({
        ...player,
        currentTeam: team.name,
        currentTeamId: team.id,
        leagueCode,
      })
    )
  );
};

export const calculateAge = (
  dateOfBirth: string
) => {
  const today = new Date();

  const birthDate = new Date(dateOfBirth);

  let age =
    today.getFullYear() -
    birthDate.getFullYear();

  const monthDifference =
    today.getMonth() - birthDate.getMonth();

  if (
    monthDifference < 0 ||
    (monthDifference === 0 &&
      today.getDate() < birthDate.getDate())
  ) {
    age--;
  }

  return age;
};