import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TypeOsListComponent } from './type-os-list.component';

describe('TypeOsListComponent', () => {
  let component: TypeOsListComponent;
  let fixture: ComponentFixture<TypeOsListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TypeOsListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TypeOsListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
