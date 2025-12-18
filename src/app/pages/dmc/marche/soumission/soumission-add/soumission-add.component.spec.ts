import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SoumissionAddComponent } from './soumission-add.component';

describe('SoumissionAddComponent', () => {
  let component: SoumissionAddComponent;
  let fixture: ComponentFixture<SoumissionAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SoumissionAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SoumissionAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
