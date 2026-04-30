import { computed, inject, Injectable, signal } from '@angular/core';
import { Disease } from '../domain/model/disease.entity';
import { DiseasesApi } from '../infrastructure/diseases-api';

@Injectable({ providedIn: 'root' })
export class DiseasesStore {
  private diseasesSignal = signal<Disease[]>([]);
  private diseasesApi = inject(DiseasesApi);

  readonly diseases = computed(() => this.diseasesSignal());

  loadDiseases(): void {
    if (this.diseasesSignal().length === 0) {
      this.diseasesApi.getCountries().subscribe(diseases => {
        this.diseasesSignal.set(diseases);
      });
    }
  }
}
