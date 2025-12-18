import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MarcheAddComponent } from './marche-add.component';

describe('MarcheAddComponent', () => {
  let component: MarcheAddComponent;
  let fixture: ComponentFixture<MarcheAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarcheAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarcheAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
