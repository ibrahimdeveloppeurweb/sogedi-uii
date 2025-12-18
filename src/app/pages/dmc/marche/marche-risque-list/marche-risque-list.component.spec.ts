import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarcheRisqueListComponent } from './marche-risque-list.component';

describe('MarcheRisqueListComponent', () => {
  let component: MarcheRisqueListComponent;
  let fixture: ComponentFixture<MarcheRisqueListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MarcheRisqueListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MarcheRisqueListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
