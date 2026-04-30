import { Disease } from '../domain/model/disease.entity';
import { DiseaseResource } from './diseases-response';

export class DiseaseAssembler {

  static toEntityFromResource(resource: DiseaseResource): Disease {
    return {
      country:    resource.country,
      cases:      resource.cases,
      deaths:     resource.deaths,
      recovered:  resource.recovered,
      population: resource.population,
      continent:  resource.continent,
      flag:       resource.countryInfo.flag,
      infoUrl:    `https://www.worldometers.info/coronavirus/country/${resource.country.toLowerCase().replace(/\s+/g, '-')}/`
    } as Disease;
  }

  static toEntitiesFromResponse(resources: DiseaseResource[]): Disease[] {
    return resources.map(resource =>
      this.toEntityFromResource(resource)
    );
  }
}
