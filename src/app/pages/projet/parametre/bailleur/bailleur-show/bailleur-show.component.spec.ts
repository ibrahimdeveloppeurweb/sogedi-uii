/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { BailleurShowComponent } from './bailleur-show.component';

describe('BailleurShowComponent', () => {
  let component: BailleurShowComponent;
  let fixture: ComponentFixture<BailleurShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BailleurShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BailleurShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
