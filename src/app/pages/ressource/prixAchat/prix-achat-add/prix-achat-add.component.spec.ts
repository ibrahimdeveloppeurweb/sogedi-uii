import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrixAchatAddComponent } from './prix-achat-add.component';

describe('PrixAchatAddComponent', () => {
  let component: PrixAchatAddComponent;
  let fixture: ComponentFixture<PrixAchatAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrixAchatAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PrixAchatAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
