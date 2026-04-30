import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DiseaseList } from './disease-list';

describe('DiseaseList', () => {
  let component: DiseaseList;
  let fixture: ComponentFixture<DiseaseList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DiseaseList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DiseaseList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
