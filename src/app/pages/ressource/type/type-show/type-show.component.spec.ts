import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TypeShowComponent } from './type-show.component';

describe('TypeShowComponent', () => {
  let component: TypeShowComponent;
  let fixture: ComponentFixture<TypeShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TypeShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TypeShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
