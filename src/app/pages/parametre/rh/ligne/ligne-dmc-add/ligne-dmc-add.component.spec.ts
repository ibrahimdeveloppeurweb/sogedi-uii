import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LigneDmcAddComponent } from './ligne-dmc-add.component';

describe('LigneDmcAddComponent', () => {
  let component: LigneDmcAddComponent;
  let fixture: ComponentFixture<LigneDmcAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LigneDmcAddComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LigneDmcAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
