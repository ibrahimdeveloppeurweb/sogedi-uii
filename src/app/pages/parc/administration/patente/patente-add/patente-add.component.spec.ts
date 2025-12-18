import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatenteAddComponent } from './patente-add.component';

describe('PatenteAddComponent', () => {
  let component: PatenteAddComponent;
  let fixture: ComponentFixture<PatenteAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PatenteAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PatenteAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
