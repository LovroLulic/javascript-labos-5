import { HttpClient } from '@angular/common/http';
import { computed, inject, Service, signal } from '@angular/core';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { API } from './api';

interface KorisnikBaza {
  email: string;
  lozinka: string;
}

@Service()
export class AuthServis {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  // u sessionStorage ide samo korisničko ime, nikad lozinka
  private readonly _korisnik = signal<string | null>(sessionStorage.getItem('korisnik'));
  readonly korisnik = this._korisnik.asReadonly();
  readonly prijavljen = computed(() => this._korisnik() !== null);

  private postavi(ime: string) {
    this._korisnik.set(ime);
    sessionStorage.setItem('korisnik', ime);
  }

  async registracija(ime: string, email: string, lozinka: string): Promise<void> {
    await firstValueFrom(this.http.put(`${API}/korisnici/${ime}.json`, { email, lozinka }));
    this.postavi(ime);
    this.router.navigate(['/profil']);
  }

  // vraća poruku o grešci ili null ako je prijava uspjela
  async prijava(ime: string, lozinka: string): Promise<string | null> {
    try {
      const k = await firstValueFrom(
        this.http.get<KorisnikBaza | null>(`${API}/korisnici/${ime}.json`),
      );
      if (k === null || k.lozinka !== lozinka) return 'Pogrešno korisničko ime ili lozinka.';
    } catch {
      return 'Prijava nije uspjela (greška veze s bazom).';
    }
    this.postavi(ime);
    this.router.navigate(['/profil']);
    return null;
  }

  odjava() {
    this._korisnik.set(null);
    sessionStorage.removeItem('korisnik');
    this.router.navigate(['/']);
  }
}
