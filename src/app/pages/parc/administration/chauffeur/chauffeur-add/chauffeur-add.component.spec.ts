import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChauffeurAddComponent } from './chauffeur-add.component';

describe('ChauffeurAddComponent', () => {
  let component: ChauffeurAddComponent;
  let fixture: ComponentFixture<ChauffeurAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChauffeurAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ChauffeurAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
