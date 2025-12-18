import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProvisoireShowComponent } from './provisoire-show.component';

describe('ProvisoireShowComponent', () => {
  let component: ProvisoireShowComponent;
  let fixture: ComponentFixture<ProvisoireShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProvisoireShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ProvisoireShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
