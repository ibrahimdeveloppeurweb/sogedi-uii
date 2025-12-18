import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LotShowGlobalComponent } from './lot-show-global.component';

describe('LotShowGlobalComponent', () => {
  let component: LotShowGlobalComponent;
  let fixture: ComponentFixture<LotShowGlobalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LotShowGlobalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LotShowGlobalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
