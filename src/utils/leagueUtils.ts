import { leagues } from "../constants/leagues";

export const getLeagueName = (code: string) => {
  return (
    leagues.find((l) => l.code === code)?.name ??
    code
  );
};