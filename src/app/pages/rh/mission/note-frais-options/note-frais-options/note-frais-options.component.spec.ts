import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NoteFraisOptionsComponent } from './note-frais-options.component';

describe('NoteFraisOptionsComponent', () => {
  let component: NoteFraisOptionsComponent;
  let fixture: ComponentFixture<NoteFraisOptionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoteFraisOptionsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(NoteFraisOptionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
