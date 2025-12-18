import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FerieAddComponent } from './ferie-add.component';

describe('FerieAddComponent', () => {
  let component: FerieAddComponent;
  let fixture: ComponentFixture<FerieAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FerieAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FerieAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
