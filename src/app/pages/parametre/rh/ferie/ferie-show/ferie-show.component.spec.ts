import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FerieShowComponent } from './ferie-show.component';

describe('FerieShowComponent', () => {
  let component: FerieShowComponent;
  let fixture: ComponentFixture<FerieShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FerieShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FerieShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
