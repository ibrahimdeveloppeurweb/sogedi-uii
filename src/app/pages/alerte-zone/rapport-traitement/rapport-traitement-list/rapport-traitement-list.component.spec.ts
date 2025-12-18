import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RapportTraitementListComponent } from './rapport-traitement-list.component';

describe('RapportTraitementListComponent', () => {
  let component: RapportTraitementListComponent;
  let fixture: ComponentFixture<RapportTraitementListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RapportTraitementListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RapportTraitementListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
