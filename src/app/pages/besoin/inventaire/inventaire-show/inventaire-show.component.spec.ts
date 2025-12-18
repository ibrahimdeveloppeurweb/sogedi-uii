import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InventaireShowComponent } from './inventaire-show.component';

describe('InventaireShowComponent', () => {
  let component: InventaireShowComponent;
  let fixture: ComponentFixture<InventaireShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InventaireShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(InventaireShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
