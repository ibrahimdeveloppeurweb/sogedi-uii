import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ZoneIndustrielleListComponent } from './zone-industrielle-list.component';

describe('ZoneIndustrielleListComponent', () => {
  let component: ZoneIndustrielleListComponent;
  let fixture: ComponentFixture<ZoneIndustrielleListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ZoneIndustrielleListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ZoneIndustrielleListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
