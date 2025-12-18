import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PndListComponent } from './pnd-list.component';

describe('PndListComponent', () => {
  let component: PndListComponent;
  let fixture: ComponentFixture<PndListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PndListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PndListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
