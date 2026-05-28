export const flattenPlayers = (
  teams: any[]
) => {
  return teams.flatMap((team) =>
    (team.squad || []).map(
      (player: any) => ({
        ...player,
        currentTeam: team.name,
      })
    )
  );
};