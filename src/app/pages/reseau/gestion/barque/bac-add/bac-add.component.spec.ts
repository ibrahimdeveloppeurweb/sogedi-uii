import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BacAddComponent } from './bac-add.component';

describe('BacAddComponent', () => {
  let component: BacAddComponent;
  let fixture: ComponentFixture<BacAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BacAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BacAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
