import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TresorerieListComponent } from './tresorerie-list.component';

describe('TresorerieListComponent', () => {
  let component: TresorerieListComponent;
  let fixture: ComponentFixture<TresorerieListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TresorerieListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TresorerieListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
