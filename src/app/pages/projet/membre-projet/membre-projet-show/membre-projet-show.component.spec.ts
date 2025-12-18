import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MembreProjetShowComponent } from './membre-projet-show.component';

describe('MembreProjetShowComponent', () => {
  let component: MembreProjetShowComponent;
  let fixture: ComponentFixture<MembreProjetShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MembreProjetShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MembreProjetShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
