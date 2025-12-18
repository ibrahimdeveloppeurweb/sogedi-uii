import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RapportTraitementShowComponent } from './rapport-traitement-show.component';

describe('RapportTraitementShowComponent', () => {
  let component: RapportTraitementShowComponent;
  let fixture: ComponentFixture<RapportTraitementShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RapportTraitementShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RapportTraitementShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
