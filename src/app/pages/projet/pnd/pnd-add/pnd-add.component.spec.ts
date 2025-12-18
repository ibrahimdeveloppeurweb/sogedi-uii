import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PndAddComponent } from './pnd-add.component';

describe('PndAddComponent', () => {
  let component: PndAddComponent;
  let fixture: ComponentFixture<PndAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PndAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PndAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
