import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarcheReceptionComponent } from './marche-reception.component';

describe('MarcheReceptionComponent', () => {
  let component: MarcheReceptionComponent;
  let fixture: ComponentFixture<MarcheReceptionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MarcheReceptionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MarcheReceptionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
