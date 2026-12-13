# Korištenje AI-ja

Ime i prezime: Lovro Lulić, JMBAG: 0246128491

## Alati
- Claude i Gemini za početni kostur komponenti i pomoć oko servisa za Firebase

## Za što sam koristio AI
| Dio aplikacije | Što je napravio AI | Što sam napravio sam |
|---|---|---|
| prijava (`prijava.ts`, `prijava.html`) | početni kostur komponente i HTML forme | dodao validaciju, poruke grešaka i spojio s prijavom |
| registracija (`registracija.ts`, `registracija.html`) | osnovni kostur forme i HTML-a | složio pravila validacije, provjeru podudaranja lozinki i sve poruke |
| popis (`popis.ts`, `popis.html`) | osnovni kostur prikaza | dodao filtriranje po nazivu i sortiranje po vremenu pripreme u `computed` te poruke kad se učitava ili pukne veza |
| profil (`profil.ts`, `profil.html`) | početni kostur forme i liste mojih recepata | dodao validaciju recepta, uređivanje i brisanje (`uredi`, `obrisi`, `otkazi`) i poruke grešaka |
| zapis-kartica (`zapis-kartica.ts`, `zapis-kartica.html`) | HTML kostur kartice | ubacio `input` i `output` signale, sakrio gumbe kad nisu moji recepti i dodao pipe za vrijeme |
| `auth-servis.ts` | napisao veći dio koda za prijavu/registraciju na Firebase (`GET`/`PUT`) i rad sa `sessionStorage` | dodao poruke grešaka i spojio s ostatkom aplikacije |
| `zapisi-servis.ts` | napisao veći dio HTTP poziva (`GET`, `POST`, `PATCH`, `DELETE`) i osvježavanje signala | dodao poruke grešaka i spojio servis s komponentama |
| `zapis.model.ts`, `trajanje-pipe.ts`, `prijavljen-guard.ts`, `app.routes.ts` | — | napisao samostalno |

## Primjeri upita (2–3)
> napravi mi kostur za prijavu u angularu s bootstrapom i signal forms

> kako u angular servisu spojiti registraciju i prijavu na firebase realtime database i spremiti korisnika u sessionStorage

> kako u servisu napraviti get, post, patch i delete na firebase tako da se signal odmah osvježi bez ponovnog učitavanja svega

## Što je AI napisao krivo i kako sam ispravio
- U početku je stalno gurao stari `FormGroup`, `*ngIf`, `*ngFor` i `@Input()`/`@Output()`, pa sam to sve prebacio na Signal Forms (`form`, `FormField`, `FormRoot`), `@if`/`@for` i `input()`/`output()`.
- Mislio je da Firebase `GET` vraća obično polje umjesto objekta s ključevima, pa je trebalo provući odgovor kroz `izObjekta()`.

## Što sam naučio
Skuzio sam kako dijeliti podatke između više komponenti preko signala u servisu i kako rade nove Signal Forms s validacijom u Angularu 22.

## Izmjena koju sam napravio bez AI-ja
- Promijenio sam sortiranje recepata u `popis.ts` tako da se sortiraju po vremenu pripreme (`a.vrijeme - b.vrijeme`) od najbržih prema najdužima umjesto po abecedi.
- Dodao ispis poruka grešaka ispod input polja u `prijava.html` jer su u `prijava.ts` već bile napisane, ali se nisu vidjele na ekranu.
- Sam sam napisao guard za profil (`prijavljen-guard.ts`), rute (`app.routes.ts`) i pipe za pretvaranje minuta u sate i minute (`trajanje-pipe.ts`).

## Što mi nije jasno
- Većinu koda u `auth-servis.ts` i `zapisi-servis.ts` je napisao AI pa sam iz toga čitao i pokušao učit kako sve radi, ali mi još uvijek nije skroz jasan ovaj dio s `firstValueFrom` kod HTTP zahtjeva i kako točno radi osvježavanje `_zapisi` signala nakon uređivanja i brisanja.