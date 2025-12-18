import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MembreProjetListComponent } from './membre-projet-list.component';

describe('MembreProjetListComponent', () => {
  let component: MembreProjetListComponent;
  let fixture: ComponentFixture<MembreProjetListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MembreProjetListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MembreProjetListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
