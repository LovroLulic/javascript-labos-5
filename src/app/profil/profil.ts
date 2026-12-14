import { Component, computed, inject, signal } from '@angular/core';
import { form, FormField, FormRoot, min, minLength, maxLength, required } from '@angular/forms/signals';
import { AuthServis } from '../auth-servis';
import { Zapis } from '../zapis.model';
import { ZapisiServis } from '../zapisi-servis';
import { ZapisKartica } from '../zapis-kartica/zapis-kartica';

const PRAZNO = { naziv: '', sastojci: '', vrijeme: 1, vegetarijanski: false , napomena: ''};

@Component({
  selector: 'app-profil',
  imports: [ZapisKartica, FormField, FormRoot],
  templateUrl: './profil.html',
})
export class Profil {
  private readonly auth = inject(AuthServis);
  protected readonly servis = inject(ZapisiServis);
  protected readonly greska = signal<string | null>(null);

  protected readonly uredjujem = signal<string | null>(null);

  protected readonly moji = computed(() =>
    this.servis.zapisi().filter((z) => z.korisnik === this.auth.korisnik()),
  );

  private readonly model = signal({ ...PRAZNO });

  protected readonly forma = form(
    this.model,
    (polja) => {
      required(polja.naziv, { message: 'Naziv je obavezan.' });
      minLength(polja.naziv, 3, { message: 'Barem 3 znaka.' });
      required(polja.sastojci, { message: 'Sastojci su obavezni.' });
      min(polja.vrijeme, 1, { message: 'Barem 1 minuta.' });
      maxLength(polja.napomena, 200, { message: 'Najviše 200 znakova.' });
    },
    {
      submission: {
        action: async () => {
          const z = { ...this.model(), korisnik: this.auth.korisnik()! };
          const id = this.uredjujem();
          try {
            if (id) await this.servis.uredi(id, z);
            else await this.servis.dodaj(z);
            this.greska.set(null);
            this.otkazi();
          } catch {
            this.greska.set('Spremanje nije uspjelo.');
          }
        },
      },
    },
  );

  constructor() {
    this.servis.ucitaj();
  }

  protected uredi(z: Zapis) {
    this.uredjujem.set(z.id!);
    this.model.set({
      naziv: z.naziv,
      sastojci: z.sastojci,
      vrijeme: z.vrijeme,
      vegetarijanski: z.vegetarijanski,
      napomena: z.napomena ?? ''    
    });
  }

  protected async obrisi(z: Zapis) {
    try {
      await this.servis.obrisi(z.id!);
    } catch {
      this.greska.set('Brisanje nije uspjelo.');
    }
  }

  protected otkazi() {
    this.uredjujem.set(null);
    this.model.set({ ...PRAZNO });
    this.forma().reset();
  }
}
