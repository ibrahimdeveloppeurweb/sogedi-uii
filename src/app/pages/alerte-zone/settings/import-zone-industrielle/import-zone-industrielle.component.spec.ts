import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImportZoneIndustrielleComponent } from './import-zone-industrielle.component';

describe('ImportZoneIndustrielleComponent', () => {
  let component: ImportZoneIndustrielleComponent;
  let fixture: ComponentFixture<ImportZoneIndustrielleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ImportZoneIndustrielleComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ImportZoneIndustrielleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
