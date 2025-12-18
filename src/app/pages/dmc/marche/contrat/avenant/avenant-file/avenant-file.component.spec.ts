import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AvenantFileComponent } from './avenant-file.component';

describe('AvenantFileComponent', () => {
  let component: AvenantFileComponent;
  let fixture: ComponentFixture<AvenantFileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AvenantFileComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AvenantFileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
