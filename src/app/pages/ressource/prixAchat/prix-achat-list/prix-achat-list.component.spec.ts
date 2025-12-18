import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrixAchatListComponent } from './prix-achat-list.component';

describe('PrixAchatListComponent', () => {
  let component: PrixAchatListComponent;
  let fixture: ComponentFixture<PrixAchatListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrixAchatListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PrixAchatListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
