import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PartielleAddComponent } from './partielle-add.component';

describe('PartielleAddComponent', () => {
  let component: PartielleAddComponent;
  let fixture: ComponentFixture<PartielleAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PartielleAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PartielleAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
