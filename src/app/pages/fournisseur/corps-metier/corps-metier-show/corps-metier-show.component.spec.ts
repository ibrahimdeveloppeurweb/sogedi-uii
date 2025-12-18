import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CorpsMetierShowComponent } from './corps-metier-show.component';

describe('CorpsMetierShowComponent', () => {
  let component: CorpsMetierShowComponent;
  let fixture: ComponentFixture<CorpsMetierShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CorpsMetierShowComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CorpsMetierShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
