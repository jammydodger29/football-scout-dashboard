import type { Player } from "../../types/player";
import type { Team } from "../../types/team";

export const mockTeam: Team = {
  id: 5,
  name: "Chelsea",
  shortName: "Chelsea",
  founded: 1905,
  venue: "Stamford Bridge",
  crest: "chelsea.png",
  tla: "CHE",
};

export const mockPlayer: Player = {
  id: 7,
  name: "Cristiano Ronaldo",
  position: "Attacker",
  nationality: "Portugal",
  dateOfBirth: "1985-02-05",
  currentTeam: "Al Nassr",
  leagueCode: "SA",
};

export const mockSquadPlayers = [
  {
    id: 1,
    name: "Bukayo Saka",
    position: "Winger",
    nationality: "England",
    dateOfBirth: "2001-09-05",
  },
];
