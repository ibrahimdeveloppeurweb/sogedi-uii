import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PartielleShowComponent } from './partielle-show.component';

describe('PartielleShowComponent', () => {
  let component: PartielleShowComponent;
  let fixture: ComponentFixture<PartielleShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PartielleShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PartielleShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
