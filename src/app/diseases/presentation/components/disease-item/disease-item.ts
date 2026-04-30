import { Component, inject, input } from '@angular/core';
import { Disease } from '../../../domain/model/disease.entity';
import { MatCard, MatCardActions, MatCardContent, MatCardHeader, MatCardImage, MatCardSubtitle, MatCardTitle } from '@angular/material/card';
import { MatButton } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslatePipe } from '@ngx-translate/core';
import {DecimalPipe} from '@angular/common';

@Component({
  selector: 'app-disease-item',
  imports: [
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardSubtitle,
    MatCardImage,
    MatCardContent,
    MatCardActions,
    MatButton,
    TranslatePipe,
    DecimalPipe
  ],
  templateUrl: './disease-item.html',
  styleUrl: './disease-item.css'
})
export class DiseaseItem {
  private snackBar = inject(MatSnackBar);
  disease = input.required<Disease>();

  viewDetails(): void {
    window.open(this.disease().infoUrl, '_blank');
  }

  async shareDiseaseData(): Promise<void> {
    const shareData = {
      title: this.disease().country,
      url: this.disease().infoUrl
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        this.snackBar.open('Shared successfully!', 'Close', { duration: 3000 });
      } catch {
        this.snackBar.open('Sharing failed!', 'Close', { duration: 3000 });
      }
    } else {
      try {
        await navigator.clipboard.writeText(shareData.url);
        this.snackBar.open('URL copied to clipboard!', 'Close', { duration: 3000 });
      } catch {
        this.snackBar.open('Failed to copy!', 'Close', { duration: 3000 });
      }
    }
  }
}
