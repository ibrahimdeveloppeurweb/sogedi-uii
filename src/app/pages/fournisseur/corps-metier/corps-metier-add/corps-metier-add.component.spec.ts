import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CorpsMetierAddComponent } from './corps-metier-add.component';

describe('CorpsMetierAddComponent', () => {
  let component: CorpsMetierAddComponent;
  let fixture: ComponentFixture<CorpsMetierAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CorpsMetierAddComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CorpsMetierAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
