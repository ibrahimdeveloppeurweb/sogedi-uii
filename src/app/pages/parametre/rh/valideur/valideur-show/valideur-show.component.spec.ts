import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValideurShowComponent } from './valideur-show.component';

describe('ValideurShowComponent', () => {
  let component: ValideurShowComponent;
  let fixture: ComponentFixture<ValideurShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValideurShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ValideurShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
