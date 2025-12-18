import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MarcheContratAddComponent } from './contrat-add.component';

describe('MarcheContratAddComponent', () => {
  let component: MarcheContratAddComponent;
  let fixture: ComponentFixture<MarcheContratAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarcheContratAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarcheContratAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
