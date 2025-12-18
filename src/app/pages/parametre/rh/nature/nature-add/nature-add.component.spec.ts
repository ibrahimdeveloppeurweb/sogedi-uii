import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { NatureAddComponent } from './nature-add.component';

describe('NatureAddComponent', () => {
  let component: NatureAddComponent;
  let fixture: ComponentFixture<NatureAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ NatureAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(NatureAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
