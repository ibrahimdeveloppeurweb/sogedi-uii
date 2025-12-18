import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChauffeurShowComponent } from './chauffeur-show.component';

describe('ChauffeurShowComponent', () => {
  let component: ChauffeurShowComponent;
  let fixture: ComponentFixture<ChauffeurShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChauffeurShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ChauffeurShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
