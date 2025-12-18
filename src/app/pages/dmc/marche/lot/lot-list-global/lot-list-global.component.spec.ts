import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LotListGlobalComponent } from './lot-list-global.component';

describe('LotListGlobalComponent', () => {
  let component: LotListGlobalComponent;
  let fixture: ComponentFixture<LotListGlobalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LotListGlobalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LotListGlobalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
