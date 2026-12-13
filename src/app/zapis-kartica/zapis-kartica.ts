import { Component, input, output } from '@angular/core';
import { Zapis } from '../zapis.model';
import { TrajanjePipe } from '../trajanje-pipe';

@Component({
  selector: 'app-zapis-kartica',
  imports: [TrajanjePipe],
  templateUrl: './zapis-kartica.html',
})
export class ZapisKartica {
  zapis = input.required<Zapis>();
  akcije = input(false); // gumbi Uredi/Obriši samo na profilu
  uredi = output<Zapis>();
  obrisi = output<Zapis>();
}
