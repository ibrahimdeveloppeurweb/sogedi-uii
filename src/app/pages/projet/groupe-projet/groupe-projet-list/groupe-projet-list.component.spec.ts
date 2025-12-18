import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GroupeProjetListComponent } from './groupe-projet-list.component';

describe('GroupeProjetListComponent', () => {
  let component: GroupeProjetListComponent;
  let fixture: ComponentFixture<GroupeProjetListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GroupeProjetListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(GroupeProjetListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
