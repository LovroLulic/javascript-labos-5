import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { API } from './api';
import { izObjekta, Zapis } from './zapis.model';

@Service()
export class ZapisiServis {
  private readonly http = inject(HttpClient);

  private readonly _zapisi = signal<Zapis[]>([]);
  readonly zapisi = this._zapisi.asReadonly();
  readonly ucitavanje = signal(true);
  readonly greska = signal<string | null>(null);
  private ucitano = false;

  // GET svih zapisa, samo jednom (Popis i Profil dijele isti signal)
  ucitaj() {
    if (this.ucitano) return;
    this.ucitano = true;
    this.ucitavanje.set(true);
    this.http.get<Record<string, Omit<Zapis, 'id'>> | null>(`${API}/zapisi.json`).subscribe({
      next: (obj) => {
        this._zapisi.set(izObjekta(obj));
        this.ucitavanje.set(false);
        this.greska.set(null);
      },
      error: () => {
        this.greska.set('Zapisi se nisu mogli učitati.');
        this.ucitavanje.set(false);
        this.ucitano = false;
      },
    });
  }

  async dodaj(z: Omit<Zapis, 'id'>): Promise<void> {
    const odg = await firstValueFrom(this.http.post<{ name: string }>(`${API}/zapisi.json`, z));
    const novi: Zapis = { ...z, id: odg.name };
    this._zapisi.update((p) => [...p, novi]);
  }

  async uredi(id: string, z: Omit<Zapis, 'id'>): Promise<void> {
    await firstValueFrom(this.http.patch(`${API}/zapisi/${id}.json`, z));
    this._zapisi.update((p) => p.map((x) => (x.id === id ? { ...z, id } : x)));
  }

  async obrisi(id: string): Promise<void> {
    await firstValueFrom(this.http.delete(`${API}/zapisi/${id}.json`));
    this._zapisi.update((p) => p.filter((x) => x.id !== id));
  }
}
