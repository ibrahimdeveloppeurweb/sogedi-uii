import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MarcheSuiviComponent } from './marche-suivi.component';

describe('MarcheAddComponent', () => {
  let component: MarcheSuiviComponent;
  let fixture: ComponentFixture<MarcheSuiviComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarcheSuiviComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarcheSuiviComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
