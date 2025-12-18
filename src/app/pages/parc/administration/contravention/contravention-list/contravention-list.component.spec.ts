import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContraventionListComponent } from './contravention-list.component';

describe('ContraventionListComponent', () => {
  let component: ContraventionListComponent;
  let fixture: ComponentFixture<ContraventionListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContraventionListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ContraventionListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
