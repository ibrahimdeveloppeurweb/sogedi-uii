import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SoumissionnaireListComponent } from './soumissionnaire-list.component';

describe('SoumissionnaireListComponent', () => {
  let component: SoumissionnaireListComponent;
  let fixture: ComponentFixture<SoumissionnaireListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SoumissionnaireListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SoumissionnaireListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
