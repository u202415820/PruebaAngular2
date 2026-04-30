import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DiseaseItem } from './disease-item';

describe('DiseaseItem', () => {
  let component: DiseaseItem;
  let fixture: ComponentFixture<DiseaseItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DiseaseItem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DiseaseItem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
