import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrdreServiceListComponent } from './ordre-service-list.component';

describe('OrdreServiceListComponent', () => {
  let component: OrdreServiceListComponent;
  let fixture: ComponentFixture<OrdreServiceListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OrdreServiceListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(OrdreServiceListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
