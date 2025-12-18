import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TypeOsShowComponent } from './type-os-show.component';

describe('TypeOsShowComponent', () => {
  let component: TypeOsShowComponent;
  let fixture: ComponentFixture<TypeOsShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TypeOsShowComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TypeOsShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
