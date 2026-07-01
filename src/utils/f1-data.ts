export interface Team {
  id: number;
  name: string;
  base: string;
}

export interface Driver {
  id: number;
  name: string;
  team: string;
  points: number;
}

export const teams: Team[] = [
  { id: 1, name: "McLaren", base: "Woking, United Kingdom" },
  { id: 2, name: "Ferrari", base: "Maranello, Italy" },
  { id: 3, name: "Red Bull Racing", base: "Milton Keynes, United Kingdom" }
];

export const drivers: Driver[] = [
  { id: 1, name: "Max Verstappen", team: "Red Bull Racing", points: 403 },
  { id: 2, name: "Lando Norris", team: "McLaren", points: 331 },
  { id: 3, name: "Charles Leclerc", team: "Ferrari", points: 308 }
];