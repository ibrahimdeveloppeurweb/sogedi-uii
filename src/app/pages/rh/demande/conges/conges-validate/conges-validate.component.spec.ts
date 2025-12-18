import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CongesValidateComponent } from './conges-validate.component';

describe('CongesValidateComponent', () => {
  let component: CongesValidateComponent;
  let fixture: ComponentFixture<CongesValidateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CongesValidateComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CongesValidateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
