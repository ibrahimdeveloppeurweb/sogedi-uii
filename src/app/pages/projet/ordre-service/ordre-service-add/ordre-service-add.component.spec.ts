import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrdreServiceAddComponent } from './ordre-service-add.component';

describe('OrdreServiceAddComponent', () => {
  let component: OrdreServiceAddComponent;
  let fixture: ComponentFixture<OrdreServiceAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OrdreServiceAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(OrdreServiceAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
