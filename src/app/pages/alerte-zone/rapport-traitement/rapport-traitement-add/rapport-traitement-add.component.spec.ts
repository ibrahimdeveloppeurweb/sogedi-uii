import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RapportTraitementAddComponent } from './rapport-traitement-add.component';

describe('RapportTraitementAddComponent', () => {
  let component: RapportTraitementAddComponent;
  let fixture: ComponentFixture<RapportTraitementAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RapportTraitementAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RapportTraitementAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
