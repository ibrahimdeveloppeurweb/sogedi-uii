import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BacListComponent } from './bac-list.component';

describe('BacListComponent', () => {
  let component: BacListComponent;
  let fixture: ComponentFixture<BacListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BacListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BacListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
