import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TiersShowComponent } from './tiers-show.component';

describe('TiersShowComponent', () => {
  let component: TiersShowComponent;
  let fixture: ComponentFixture<TiersShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TiersShowComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TiersShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
