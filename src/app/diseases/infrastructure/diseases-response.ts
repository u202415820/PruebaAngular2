export interface CountryInfoResource {
  flag: string;
}

export interface DiseaseResource {
  country: string;
  cases: number;
  deaths: number;
  recovered: number;
  population: number;
  continent: string;
  countryInfo: CountryInfoResource;
}
