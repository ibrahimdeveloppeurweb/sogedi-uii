import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrixAchatShowComponent } from './prix-achat-show.component';

describe('PrixAchatShowComponent', () => {
  let component: PrixAchatShowComponent;
  let fixture: ComponentFixture<PrixAchatShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrixAchatShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PrixAchatShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
