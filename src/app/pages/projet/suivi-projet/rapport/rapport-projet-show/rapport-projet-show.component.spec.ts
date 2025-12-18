import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RapportProjetShowComponent } from './rapport-projet-show.component';

describe('RapportProjetShowComponent', () => {
  let component: RapportProjetShowComponent;
  let fixture: ComponentFixture<RapportProjetShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RapportProjetShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RapportProjetShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
