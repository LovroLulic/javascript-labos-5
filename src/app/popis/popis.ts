import { Component, computed, inject, signal } from '@angular/core';
import { ZapisiServis } from '../zapisi-servis';
import { ZapisKartica } from '../zapis-kartica/zapis-kartica';

@Component({
  selector: 'app-popis',
  imports: [ZapisKartica],
  templateUrl: './popis.html',
})
export class Popis {
  protected readonly servis = inject(ZapisiServis);
  protected readonly filtar = signal('');


  protected readonly prikaz = computed(() => {
    const f = this.filtar().trim().toLowerCase();
    return this.servis
      .zapisi()
      .filter((z) => z.naziv.toLowerCase().includes(f))
      .sort((a, b) => a.vrijeme - b.vrijeme);
  });

  constructor() {
    this.servis.ucitaj();
  }

  protected promjenaFiltra(e: Event) {
    this.filtar.set((e.target as HTMLInputElement).value);
  }
}
