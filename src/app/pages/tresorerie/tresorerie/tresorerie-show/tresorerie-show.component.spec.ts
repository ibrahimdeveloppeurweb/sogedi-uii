import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TresorerieShowComponent } from './tresorerie-show.component';

describe('TresorerieShowComponent', () => {
  let component: TresorerieShowComponent;
  let fixture: ComponentFixture<TresorerieShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TresorerieShowComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TresorerieShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
