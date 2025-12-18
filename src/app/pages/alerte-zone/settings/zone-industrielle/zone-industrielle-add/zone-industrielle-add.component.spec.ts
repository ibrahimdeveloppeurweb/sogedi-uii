import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ZoneIndustrielleAddComponent } from './zone-industrielle-add.component';

describe('ZoneIndustrielleAddComponent', () => {
  let component: ZoneIndustrielleAddComponent;
  let fixture: ComponentFixture<ZoneIndustrielleAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ZoneIndustrielleAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ZoneIndustrielleAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
