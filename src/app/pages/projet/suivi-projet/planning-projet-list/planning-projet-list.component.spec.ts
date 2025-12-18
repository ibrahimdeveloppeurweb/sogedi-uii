import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PlanningProjetListComponent } from './planning-projet-list.component';


describe('PlanningProjetListComponent', () => {
  let component: PlanningProjetListComponent;
  let fixture: ComponentFixture<PlanningProjetListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PlanningProjetListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PlanningProjetListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
