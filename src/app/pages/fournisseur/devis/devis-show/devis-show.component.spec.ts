import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DevisShowComponent } from './devis-show.component';

describe('DevisShowComponent', () => {
  let component: DevisShowComponent;
  let fixture: ComponentFixture<DevisShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DevisShowComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DevisShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
