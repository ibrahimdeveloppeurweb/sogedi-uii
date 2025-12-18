import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParcAddComponent } from './parc-add.component';

describe('ParcAddComponent', () => {
  let component: ParcAddComponent;
  let fixture: ComponentFixture<ParcAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParcAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ParcAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
