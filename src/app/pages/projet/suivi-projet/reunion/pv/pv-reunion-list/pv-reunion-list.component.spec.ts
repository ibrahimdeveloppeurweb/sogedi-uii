import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PvReunionListComponent } from './pv-reunion-list.component';

describe('PvReunionListComponent', () => {
  let component: PvReunionListComponent;
  let fixture: ComponentFixture<PvReunionListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PvReunionListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PvReunionListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
