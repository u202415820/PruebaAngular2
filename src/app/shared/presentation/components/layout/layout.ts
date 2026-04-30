import { Component, inject, OnInit } from '@angular/core';
import { DiseasesStore } from '../../../../diseases/application/diseases.store';
import { DiseaseList } from '../../../../diseases/presentation/components/disease-list/disease-list';
import { Footer } from '../footer/footer';
import { LanguageSwitcher } from '../language-switcher/language-switcher';
import { MatToolbar } from '@angular/material/toolbar';
import { TranslatePipe } from '@ngx-translate/core';
import { environment } from '../../../../../environments/environment';

@Component({
  selector: 'app-layout',
  imports: [
    DiseaseList,
    Footer,
    LanguageSwitcher,
    MatToolbar,
    TranslatePipe
  ],
  templateUrl: './layout.html',
  styleUrl: './layout.css'
})
export class Layout implements OnInit {
  protected store = inject(DiseasesStore);
  protected readonly diseases = this.store.diseases;
  protected logoUrl = `${environment.logoProviderApiBaseUrl}disease.sh?token=${environment.logoProviderPublishableKey}`;

  ngOnInit(): void {
    this.store.loadDiseases();
  }
}
