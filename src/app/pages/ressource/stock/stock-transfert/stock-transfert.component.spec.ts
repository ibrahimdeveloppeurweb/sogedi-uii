import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StockTransfertComponent } from './stock-transfert.component';

describe('StockTransfertComponent', () => {
  let component: StockTransfertComponent;
  let fixture: ComponentFixture<StockTransfertComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StockTransfertComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(StockTransfertComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
