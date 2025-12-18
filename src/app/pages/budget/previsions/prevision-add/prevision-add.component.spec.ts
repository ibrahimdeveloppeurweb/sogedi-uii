import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PrevisionAddComponent } from './prevision-add.component';

describe('PrevisionAddComponent', () => {
  let component: PrevisionAddComponent;
  let fixture: ComponentFixture<PrevisionAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PrevisionAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PrevisionAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
