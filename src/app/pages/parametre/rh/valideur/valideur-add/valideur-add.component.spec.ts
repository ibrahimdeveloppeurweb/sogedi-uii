import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValideurAddComponent } from './valideur-add.component';

describe('ValideurAddComponent', () => {
  let component: ValideurAddComponent;
  let fixture: ComponentFixture<ValideurAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValideurAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ValideurAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
