import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NoteFraisAddComponent } from './note-frais-add.component';

describe('NoteFraisAddComponent', () => {
  let component: NoteFraisAddComponent;
  let fixture: ComponentFixture<NoteFraisAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoteFraisAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(NoteFraisAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
