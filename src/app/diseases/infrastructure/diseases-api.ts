import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { DiseaseResource } from './diseases-response';
import { DiseaseAssembler } from './disease-assembler';
import { Disease } from '../domain/model/disease.entity';

@Injectable({ providedIn: 'root' })
export class DiseasesApi {
  private baseUrl = environment.diseaseApiBaseUrl;
  private countriesPath = environment.diseaseCountriesPath;
  private http = inject(HttpClient);
  
  getCountries(): Observable<Disease[]> {
    return this.http.get<DiseaseResource[]>(
      `${this.baseUrl}${this.countriesPath}`
    ).pipe(
      map(resources => DiseaseAssembler.toEntitiesFromResponse(resources))
    );
  }
}
