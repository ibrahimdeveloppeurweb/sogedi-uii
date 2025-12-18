import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StockShowComponent } from './stock-show.component';

describe('StockShowComponent', () => {
  let component: StockShowComponent;
  let fixture: ComponentFixture<StockShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StockShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(StockShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
