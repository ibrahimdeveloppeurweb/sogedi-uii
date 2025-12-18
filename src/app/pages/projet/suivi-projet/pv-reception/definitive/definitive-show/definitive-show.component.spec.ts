import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DefinitiveShowComponent } from './definitive-show.component';

describe('DefinitiveShowComponent', () => {
  let component: DefinitiveShowComponent;
  let fixture: ComponentFixture<DefinitiveShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DefinitiveShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DefinitiveShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
