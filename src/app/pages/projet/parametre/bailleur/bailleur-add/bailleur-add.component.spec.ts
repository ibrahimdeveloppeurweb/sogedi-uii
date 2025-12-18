/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { BailleurAddComponent } from './bailleur-add.component';

describe('BailleurAddComponent', () => {
  let component: BailleurAddComponent;
  let fixture: ComponentFixture<BailleurAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BailleurAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BailleurAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
