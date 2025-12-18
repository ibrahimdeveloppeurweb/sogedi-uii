import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DefinitiveListComponent } from './definitive-list.component';

describe('DefinitiveListComponent', () => {
  let component: DefinitiveListComponent;
  let fixture: ComponentFixture<DefinitiveListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DefinitiveListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DefinitiveListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
