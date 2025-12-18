import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProvisoireListComponent } from './provisoire-list.component';

describe('ProvisoireListComponent', () => {
  let component: ProvisoireListComponent;
  let fixture: ComponentFixture<ProvisoireListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProvisoireListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ProvisoireListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
