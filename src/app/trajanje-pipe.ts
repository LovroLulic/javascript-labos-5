import { Pipe, PipeTransform } from '@angular/core';

// 75 → "1 h 15 min", 45 → "45 min", 120 → "2 h"
@Pipe({ name: 'trajanje' })
export class TrajanjePipe implements PipeTransform {
  transform(minute: number): string {
    const h = Math.floor(minute / 60);
    const m = minute % 60;
    if (h === 0) return `${m} min`;
    if (m === 0) return `${h} h`;
    return `${h} h ${m} min`;
  }
}
