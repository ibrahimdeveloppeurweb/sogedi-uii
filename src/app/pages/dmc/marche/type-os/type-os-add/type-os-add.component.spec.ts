import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TypeOsAddComponent } from './type-os-add.component';

describe('TypeOsAddComponent', () => {
  let component: TypeOsAddComponent;
  let fixture: ComponentFixture<TypeOsAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TypeOsAddComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TypeOsAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
