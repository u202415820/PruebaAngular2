export class Disease {
  country: string;
  cases: number;
  deaths: number;
  recovered: number;
  population: number;
  continent: string;
  flag: string;
  infoUrl: string;

  constructor() {
    this.country = '';
    this.cases = 0;
    this.deaths = 0;
    this.recovered = 0;
    this.population = 0;
    this.continent = '';
    this.flag = '';
    this.infoUrl = '';
  }
}
