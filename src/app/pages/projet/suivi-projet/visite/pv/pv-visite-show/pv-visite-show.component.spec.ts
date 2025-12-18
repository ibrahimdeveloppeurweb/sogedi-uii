import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PvVisiteShowComponent } from './pv-visite-show.component';

describe('PvVisiteShowComponent', () => {
  let component: PvVisiteShowComponent;
  let fixture: ComponentFixture<PvVisiteShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PvVisiteShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PvVisiteShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
