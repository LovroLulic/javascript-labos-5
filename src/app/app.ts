// L5 – Angular aplikacija
// Ime i prezime: Lovro Lulić
// JMBAG: 0246128491
// Tema: 1 – Recepti
import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { AuthServis } from './auth-servis';

@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly auth = inject(AuthServis);
}
