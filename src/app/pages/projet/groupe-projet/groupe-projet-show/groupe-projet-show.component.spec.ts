import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GroupeProjetShowComponent } from './groupe-projet-show.component';


describe('GroupeProjetShowComponent', () => {
  let component: GroupeProjetShowComponent;
  let fixture: ComponentFixture<GroupeProjetShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GroupeProjetShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(GroupeProjetShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
