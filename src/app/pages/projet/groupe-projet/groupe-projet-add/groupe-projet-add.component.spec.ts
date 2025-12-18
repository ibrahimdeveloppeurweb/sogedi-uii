import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GroupeProjetAddComponent } from './groupe-projet-add.component';

describe('GroupeProjetAddComponent', () => {
  let component: GroupeProjetAddComponent;
  let fixture: ComponentFixture<GroupeProjetAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GroupeProjetAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(GroupeProjetAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
