import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InventaireAddComponent } from './inventaire-add.component';

describe('InventaireAddComponent', () => {
  let component: InventaireAddComponent;
  let fixture: ComponentFixture<InventaireAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InventaireAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(InventaireAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
