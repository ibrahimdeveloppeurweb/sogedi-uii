import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PvVisiteAddComponent } from './pv-visite-add.component';

describe('PvVisiteAddComponent', () => {
  let component: PvVisiteAddComponent;
  let fixture: ComponentFixture<PvVisiteAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PvVisiteAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PvVisiteAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
