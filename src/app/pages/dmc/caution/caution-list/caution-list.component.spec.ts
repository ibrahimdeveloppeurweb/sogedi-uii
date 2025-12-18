import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CautionListComponent } from './caution-list.component';

describe('CautionListComponent', () => {
  let component: CautionListComponent;
  let fixture: ComponentFixture<CautionListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CautionListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CautionListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
