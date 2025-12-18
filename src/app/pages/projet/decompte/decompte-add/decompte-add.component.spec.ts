import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DecompteAddComponent } from './decompte-add.component';

describe('DecompteAddComponent', () => {
  let component: DecompteAddComponent;
  let fixture: ComponentFixture<DecompteAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DecompteAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DecompteAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
