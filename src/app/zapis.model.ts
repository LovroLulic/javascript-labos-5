// Zapis teme "Recepti". id nema u bazi (to je ključ), novi zapis ga nema.
export interface Zapis {
  id?: string;
  naziv: string;
  sastojci: string;
  vrijeme: number; // minute
  vegetarijanski: boolean;
  napomena?: string;
  korisnik: string; // korisničko ime autora
}

// Firebase vraća { ključ: zapis } ili null
export function izObjekta(obj: Record<string, Omit<Zapis, 'id'>> | null): Zapis[] {
  return Object.entries(obj ?? {}).map(([id, z]) => ({ ...z, id }));
}
