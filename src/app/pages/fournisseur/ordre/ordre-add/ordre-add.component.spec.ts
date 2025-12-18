import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { OrdreAddComponent } from './ordre-add.component';

describe('OrdreAddComponent', () => {
  let component: OrdreAddComponent;
  let fixture: ComponentFixture<OrdreAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ OrdreAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(OrdreAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
