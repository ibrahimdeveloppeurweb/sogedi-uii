import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProvisoireAddComponent } from './provisoire-add.component';

describe('ProvisoireAddComponent', () => {
  let component: ProvisoireAddComponent;
  let fixture: ComponentFixture<ProvisoireAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProvisoireAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ProvisoireAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
