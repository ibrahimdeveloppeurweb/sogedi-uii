import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { OrdreShowComponent } from './ordre-show.component';

describe('OrdreShowComponent', () => {
  let component: OrdreShowComponent;
  let fixture: ComponentFixture<OrdreShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ OrdreShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(OrdreShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
