import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PvVisiteListComponent } from './pv-visite-list.component';

describe('PvVisiteListComponent', () => {
  let component: PvVisiteListComponent;
  let fixture: ComponentFixture<PvVisiteListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PvVisiteListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PvVisiteListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
