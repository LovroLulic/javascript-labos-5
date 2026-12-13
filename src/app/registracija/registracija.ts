import { Component, inject, signal } from '@angular/core';
import { email, form, FormField, FormRoot, minLength, pattern, required } from '@angular/forms/signals';
import { AuthServis } from '../auth-servis';

@Component({
  selector: 'app-registracija',
  imports: [FormField, FormRoot],
  templateUrl: './registracija.html',
})
export class Registracija {
  private readonly auth = inject(AuthServis);
  protected readonly greska = signal<string | null>(null);

  private readonly model = signal({ email: '', korisnickoIme: '', lozinka: '', ponovljena: '' });

  protected readonly forma = form(
    this.model,
    (polja) => {
      required(polja.email, { message: 'E-mail je obavezan.' });
      email(polja.email, { message: 'Unesite ispravan e-mail.' });
      required(polja.korisnickoIme, { message: 'Korisničko ime je obavezno.' });
      minLength(polja.korisnickoIme, 4, { message: 'Barem 4 znaka.' });
      pattern(polja.korisnickoIme, /^[a-zA-Z0-9]*$/, { message: 'Samo slova i brojke.' });
      required(polja.lozinka, { message: 'Lozinka je obavezna.' });
      minLength(polja.lozinka, 6, { message: 'Barem 6 znakova.' });
      required(polja.ponovljena, { message: 'Ponovite lozinku.' });
    },
    {
      submission: {
        action: async () => {
          const v = this.model();
          if (v.lozinka !== v.ponovljena) {
            this.greska.set('Lozinke se ne podudaraju.');
            return;
          }
          this.greska.set(null);
          try {
            await this.auth.registracija(v.korisnickoIme, v.email, v.lozinka);
          } catch {
            this.greska.set('Registracija nije uspjela.');
          }
        },
      },
    },
  );
}
