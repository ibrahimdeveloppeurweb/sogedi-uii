import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarcheRisqueShowComponent } from './marche-risque-show.component';

describe('MarcheRisqueShowComponent', () => {
  let component: MarcheRisqueShowComponent;
  let fixture: ComponentFixture<MarcheRisqueShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MarcheRisqueShowComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MarcheRisqueShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
