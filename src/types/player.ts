export type Player = {
  id: number;
  name: string;
  position: string;
  nationality: string;
  dateOfBirth: string;
  currentTeam?: string;
  currentTeamId?: number;
  leagueCode?: string;
};