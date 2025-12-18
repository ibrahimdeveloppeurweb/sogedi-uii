import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BpuComponent } from './bpu.component';

describe('BpuComponent', () => {
  let component: BpuComponent;
  let fixture: ComponentFixture<BpuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BpuComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BpuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
