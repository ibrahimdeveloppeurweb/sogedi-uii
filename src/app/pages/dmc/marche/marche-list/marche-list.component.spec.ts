import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MarcheListComponent } from './marche-list.component';

describe('MarcheListComponent', () => {
  let component: MarcheListComponent;
  let fixture: ComponentFixture<MarcheListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarcheListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarcheListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
