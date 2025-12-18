import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DecompteShowComponent } from './decompte-show.component';

describe('DecompteShowComponent', () => {
  let component: DecompteShowComponent;
  let fixture: ComponentFixture<DecompteShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DecompteShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DecompteShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
