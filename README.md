# L5 – Angular aplikacija

Ime i prezime: Lovro Lulić
JMBAG: 0246128491
Tema: Recepti

## Pokretanje

```bash
npm install
npm start       # http://localhost:4200
```

## Firebase

Napravite Realtime Database, zalijepite pravila iz `firebase/database.rules.json` i adresu upišite u `src/app/api.ts`.

## Što aplikacija radi

**Rute:** '' popis svih recepata, /registracija, /prijava, /profil (zaštićen guardom).

**Servisi:** AuthServis (prijavljeni korisnik u signalu + sessionStorage, registracija/prijava/odjava preko /korisnici), ZapisiServis (signal zapisa, GET/POST/PATCH/DELETE na /zapisi).

**Komponente:** Registracija, Prijava, Popis (filtar po nazivu + sortiranje po vremenu pripreme u jednom computed), Profil (vlastiti recepti, forma za dodavanje i uređivanje), ZapisKartica (input() zapis, output() uredi/obriši).

**Guard:** prijavljenGuard preusmjerava na /prijava.

**Pipe:** trajanje (75 → „1 h 15 min").
