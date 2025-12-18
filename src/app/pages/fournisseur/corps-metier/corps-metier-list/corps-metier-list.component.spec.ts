import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CorpsMetierListComponent } from './corps-metier-list.component';

describe('CorpsMetierListComponent', () => {
  let component: CorpsMetierListComponent;
  let fixture: ComponentFixture<CorpsMetierListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CorpsMetierListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CorpsMetierListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
