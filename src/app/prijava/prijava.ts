import { Component, inject, signal } from '@angular/core';
import { form, FormField, FormRoot, required } from '@angular/forms/signals';
import { AuthServis } from '../auth-servis';

@Component({
  selector: 'app-prijava',
  imports: [FormField, FormRoot],
  templateUrl: './prijava.html',
})
export class Prijava {
  private readonly auth = inject(AuthServis);
  protected readonly greska = signal<string | null>(null);

  private readonly model = signal({ korisnickoIme: '', lozinka: '' });

  protected readonly forma = form(
    this.model,
    (polja) => {
      required(polja.korisnickoIme, { message: 'Korisničko ime je obavezno.' });
      required(polja.lozinka, { message: 'Lozinka je obavezna.' });
    },
    {
      submission: {
        action: async () => {
          const v = this.model();
          this.greska.set(await this.auth.prijava(v.korisnickoIme, v.lozinka));
        },
      },
    },
  );
}
