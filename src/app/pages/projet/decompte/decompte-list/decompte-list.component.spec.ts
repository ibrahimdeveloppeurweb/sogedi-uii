import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DecompteListComponent } from './decompte-list.component';

describe('DecompteListComponent', () => {
  let component: DecompteListComponent;
  let fixture: ComponentFixture<DecompteListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DecompteListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DecompteListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
