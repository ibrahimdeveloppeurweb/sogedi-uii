import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RapportAddComponent } from './rapport-add.component';

describe('RapportAddComponent', () => {
  let component: RapportAddComponent;
  let fixture: ComponentFixture<RapportAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RapportAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RapportAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
