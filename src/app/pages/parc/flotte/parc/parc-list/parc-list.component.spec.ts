import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParcListComponent } from './parc-list.component';

describe('ParcListComponent', () => {
  let component: ParcListComponent;
  let fixture: ComponentFixture<ParcListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParcListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ParcListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
