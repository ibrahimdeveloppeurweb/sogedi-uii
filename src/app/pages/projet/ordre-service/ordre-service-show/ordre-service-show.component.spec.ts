import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrdreServiceShowComponent } from './ordre-service-show.component';

describe('OrdreServiceShowComponent', () => {
  let component: OrdreServiceShowComponent;
  let fixture: ComponentFixture<OrdreServiceShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OrdreServiceShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(OrdreServiceShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
