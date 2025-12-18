import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaitreOeuvreShowComponent } from './maitre-oeuvre-show.component';

describe('MaitreOeuvreShowComponent', () => {
  let component: MaitreOeuvreShowComponent;
  let fixture: ComponentFixture<MaitreOeuvreShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MaitreOeuvreShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MaitreOeuvreShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
