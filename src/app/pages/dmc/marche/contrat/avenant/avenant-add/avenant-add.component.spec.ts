import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AvenantAddComponent } from './avenant-add.component';

describe('AvenantAddComponent', () => {
  let component: AvenantAddComponent;
  let fixture: ComponentFixture<AvenantAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AvenantAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AvenantAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
