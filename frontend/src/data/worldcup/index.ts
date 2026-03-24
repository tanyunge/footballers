import year2014 from './2014.json';
import year2018 from './2018.json';
import year2022 from './2022.json';
import type { WorldCupYearData } from './types';

const worldCupYearDataMap: Record<string, WorldCupYearData> = {
  '2014': year2014,
  '2018': year2018,
  '2022': year2022,
};

export const worldCupYearData = Object.values(worldCupYearDataMap).sort((a, b) => b.year - a.year);

export function getWorldCupYearData(year: string): WorldCupYearData | null {
  return worldCupYearDataMap[year] ?? null;
}

export function getWorldCupYearParams() {
  return Object.keys(worldCupYearDataMap).map((year) => ({ year }));
}
