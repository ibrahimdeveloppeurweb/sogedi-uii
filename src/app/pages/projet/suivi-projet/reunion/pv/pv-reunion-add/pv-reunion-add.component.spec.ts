import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PvReunionAddComponent } from './pv-reunion-add.component';

describe('PvReunionAddComponent', () => {
  let component: PvReunionAddComponent;
  let fixture: ComponentFixture<PvReunionAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PvReunionAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PvReunionAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
