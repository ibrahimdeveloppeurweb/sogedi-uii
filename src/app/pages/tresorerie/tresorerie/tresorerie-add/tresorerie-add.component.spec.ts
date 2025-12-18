import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TresorerieAddComponent } from './tresorerie-add.component';

describe('TresorerieAddComponent', () => {
  let component: TresorerieAddComponent;
  let fixture: ComponentFixture<TresorerieAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TresorerieAddComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TresorerieAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
