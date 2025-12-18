import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DefinitiveAddComponent } from './definitive-add.component';

describe('DefinitiveAddComponent', () => {
  let component: DefinitiveAddComponent;
  let fixture: ComponentFixture<DefinitiveAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DefinitiveAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DefinitiveAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
