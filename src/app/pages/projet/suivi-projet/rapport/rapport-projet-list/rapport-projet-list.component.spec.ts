import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RapportProjetListComponent } from './rapport-projet-list.component';

describe('RapportProjetListComponent', () => {
  let component: RapportProjetListComponent;
  let fixture: ComponentFixture<RapportProjetListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RapportProjetListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RapportProjetListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
