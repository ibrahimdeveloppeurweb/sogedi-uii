import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PvReunionShowComponent } from './pv-reunion-show.component';

describe('PvReunionShowComponent', () => {
  let component: PvReunionShowComponent;
  let fixture: ComponentFixture<PvReunionShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PvReunionShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PvReunionShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
