import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DashImpactSocialComponent } from './dash-impact-social.component';

describe('DashImpactSocialComponent', () => {
  let component: DashImpactSocialComponent;
  let fixture: ComponentFixture<DashImpactSocialComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DashImpactSocialComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DashImpactSocialComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
