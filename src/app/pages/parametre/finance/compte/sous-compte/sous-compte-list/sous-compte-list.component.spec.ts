import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SousCompteListComponent } from './sous-compte-list.component';

describe('SousClasseListComponent', () => {
  let component: SousCompteListComponent;
  let fixture: ComponentFixture<SousCompteListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SousCompteListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SousCompteListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
