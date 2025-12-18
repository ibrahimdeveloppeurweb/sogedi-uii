import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SousCompteShowComponent } from './sous-compte-show.component';

describe('SousCompteShowComponent', () => {
  let component: SousCompteShowComponent;
  let fixture: ComponentFixture<SousCompteShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SousCompteShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SousCompteShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
