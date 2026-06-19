type PlayerRouteParams = {
  playerId: number;
  playerName: string;
  leagueCode?: string;
};

const getSurnameFromFullName = (playerName: string) => {
  const nameParts = playerName
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  return nameParts[nameParts.length - 1] ?? playerName.trim();
};

export const buildPlayerRoute = ({
  playerId,
  playerName,
  leagueCode,
}: PlayerRouteParams) => {
  const searchParams = new URLSearchParams();

  searchParams.set("name", getSurnameFromFullName(playerName));

  if (leagueCode) {
    searchParams.set("league", leagueCode);
  }

  return `/players/${playerId}?${searchParams.toString()}`;
};