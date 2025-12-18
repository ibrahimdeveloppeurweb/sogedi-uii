import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RapportProjetAddComponent } from './rapport-projet-add.component';

describe('RapportProjetAddComponent', () => {
  let component: RapportProjetAddComponent;
  let fixture: ComponentFixture<RapportProjetAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RapportProjetAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RapportProjetAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
