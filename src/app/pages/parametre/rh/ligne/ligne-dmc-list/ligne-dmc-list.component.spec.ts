import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LigneDmcListComponent } from './ligne-dmc-list.component';

describe('LigneDmcListComponent', () => {
  let component: LigneDmcListComponent;
  let fixture: ComponentFixture<LigneDmcListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LigneDmcListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LigneDmcListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
