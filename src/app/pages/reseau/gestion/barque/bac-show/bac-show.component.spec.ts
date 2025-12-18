import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BacShowComponent } from './bac-show.component';

describe('BacShowComponent', () => {
  let component: BacShowComponent;
  let fixture: ComponentFixture<BacShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BacShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BacShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
