import { drivers, teams, Driver, Team } from "../utils/f1-data.js";

export const getDriversList = async (): Promise<Driver[]> => {
  return drivers;
};

export const getDriverById = async (id: number): Promise<Driver | undefined> => {
  return drivers.find(d => d.id === id);
};

export const getTeamsList = async (): Promise<Team[]> => {
  return teams;
};