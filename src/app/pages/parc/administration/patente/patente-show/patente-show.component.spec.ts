import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatenteShowComponent } from './patente-show.component';

describe('PatenteShowComponent', () => {
  let component: PatenteShowComponent;
  let fixture: ComponentFixture<PatenteShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PatenteShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PatenteShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
