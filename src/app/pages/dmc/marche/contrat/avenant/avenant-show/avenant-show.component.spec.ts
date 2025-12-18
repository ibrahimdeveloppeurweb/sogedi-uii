import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AvenantShowComponent } from './avenant-show.component';

describe('AvenantShowComponent', () => {
  let component: AvenantShowComponent;
  let fixture: ComponentFixture<AvenantShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AvenantShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AvenantShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
