import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CautionShowComponent } from './caution-show.component';

describe('CautionShowComponent', () => {
  let component: CautionShowComponent;
  let fixture: ComponentFixture<CautionShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CautionShowComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CautionShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
