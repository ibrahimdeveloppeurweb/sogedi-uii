import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ReleveAddComponent } from './releve-add.component';

describe('ReleveAddComponent', () => {
  let component: ReleveAddComponent;
  let fixture: ComponentFixture<ReleveAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ReleveAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ReleveAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
