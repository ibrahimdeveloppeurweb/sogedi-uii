import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ZoneIndustrielleShowComponent } from './zone-industrielle-show.component';

describe('ZoneIndustrielleShowComponent', () => {
  let component: ZoneIndustrielleShowComponent;
  let fixture: ComponentFixture<ZoneIndustrielleShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ZoneIndustrielleShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ZoneIndustrielleShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
