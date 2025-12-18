/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { BailleurListComponent } from './bailleur-list.component';

describe('BailleurListComponent', () => {
  let component: BailleurListComponent;
  let fixture: ComponentFixture<BailleurListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BailleurListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BailleurListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
