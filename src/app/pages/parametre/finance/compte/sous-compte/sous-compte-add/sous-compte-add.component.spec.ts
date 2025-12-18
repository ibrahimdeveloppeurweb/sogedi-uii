import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SousCompteAddComponent } from './sous-compte-add.component';

describe('SousCompteAddComponent', () => {
  let component: SousCompteAddComponent;
  let fixture: ComponentFixture<SousCompteAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SousCompteAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SousCompteAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
