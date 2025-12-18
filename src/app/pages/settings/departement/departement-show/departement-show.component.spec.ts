import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DepartementShowComponent } from './departement-show.component';

describe('DepartementShowComponent', () => {
  let component: DepartementShowComponent;
  let fixture: ComponentFixture<DepartementShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DepartementShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DepartementShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
