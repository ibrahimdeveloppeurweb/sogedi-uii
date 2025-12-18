import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompteAuxilliaireAddComponent } from './compte-auxilliaire-add.component';

describe('CompteAuxilliaireAddComponent', () => {
  let component: CompteAuxilliaireAddComponent;
  let fixture: ComponentFixture<CompteAuxilliaireAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompteAuxilliaireAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CompteAuxilliaireAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
