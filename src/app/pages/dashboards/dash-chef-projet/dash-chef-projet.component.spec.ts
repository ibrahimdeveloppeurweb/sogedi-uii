import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DashChefProjetComponent } from './dash-chef-projet.component';

describe('DashChefProjetComponent', () => {
  let component: DashChefProjetComponent;
  let fixture: ComponentFixture<DashChefProjetComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DashChefProjetComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DashChefProjetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
