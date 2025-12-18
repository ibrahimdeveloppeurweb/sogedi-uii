import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContraventionShowComponent } from './contravention-show.component';

describe('ContraventionShowComponent', () => {
  let component: ContraventionShowComponent;
  let fixture: ComponentFixture<ContraventionShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContraventionShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ContraventionShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
