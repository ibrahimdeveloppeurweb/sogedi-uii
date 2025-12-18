import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LivraisonShowComponent } from './livraison-show.component';

describe('LivraisonShowComponent', () => {
  let component: LivraisonShowComponent;
  let fixture: ComponentFixture<LivraisonShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LivraisonShowComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LivraisonShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
