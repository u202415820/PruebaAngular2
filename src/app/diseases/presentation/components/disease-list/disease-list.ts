import { Component, input } from '@angular/core';
import { Disease } from '../../../domain/model/disease.entity';
import { DiseaseItem } from '../disease-item/disease-item';
import { MatGridList, MatGridTile } from '@angular/material/grid-list';

@Component({
  selector: 'app-disease-list',
  imports: [
    DiseaseItem,
    MatGridList,
    MatGridTile
  ],
  templateUrl: './disease-list.html',
  styleUrl: './disease-list.css'
})
export class DiseaseList {
  diseases = input.required<Array<Disease>>();
}
