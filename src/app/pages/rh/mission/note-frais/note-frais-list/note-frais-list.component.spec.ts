import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NoteFraisListComponent } from './note-frais-list.component';

describe('NoteFraisListComponent', () => {
  let component: NoteFraisListComponent;
  let fixture: ComponentFixture<NoteFraisListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoteFraisListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(NoteFraisListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
