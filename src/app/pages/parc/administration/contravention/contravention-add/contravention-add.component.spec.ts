import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContraventionAddComponent } from './contravention-add.component';

describe('ContraventionAddComponent', () => {
  let component: ContraventionAddComponent;
  let fixture: ComponentFixture<ContraventionAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContraventionAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ContraventionAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
