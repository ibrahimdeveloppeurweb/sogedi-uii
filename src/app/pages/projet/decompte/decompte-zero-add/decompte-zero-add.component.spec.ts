import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DecompteZeroAddComponent } from './decompte-zero-add.component';

describe('DecompteZeroAddComponent', () => {
  let component: DecompteZeroAddComponent;
  let fixture: ComponentFixture<DecompteZeroAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DecompteZeroAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DecompteZeroAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
