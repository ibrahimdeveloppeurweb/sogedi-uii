import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarcheFileDetailComponent } from './marche-file-detail.component';

describe('MarcheFileDetailComponent', () => {
  let component: MarcheFileDetailComponent;
  let fixture: ComponentFixture<MarcheFileDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MarcheFileDetailComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MarcheFileDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
