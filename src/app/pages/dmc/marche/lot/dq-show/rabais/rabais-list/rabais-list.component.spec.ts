import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RabaisListComponent } from './rabais-list.component';

describe('RabaisListComponent', () => {
  let component: RabaisListComponent;
  let fixture: ComponentFixture<RabaisListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RabaisListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RabaisListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
