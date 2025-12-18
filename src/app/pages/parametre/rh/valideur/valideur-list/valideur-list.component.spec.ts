import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValideurListComponent } from './valideur-list.component';

describe('ValideurListComponent', () => {
  let component: ValideurListComponent;
  let fixture: ComponentFixture<ValideurListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValideurListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ValideurListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
