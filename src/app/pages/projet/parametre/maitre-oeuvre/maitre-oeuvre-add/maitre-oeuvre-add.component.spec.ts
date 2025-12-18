import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaitreOeuvreAddComponent } from './maitre-oeuvre-add.component';

describe('MaitreOeuvreAddComponent', () => {
  let component: MaitreOeuvreAddComponent;
  let fixture: ComponentFixture<MaitreOeuvreAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MaitreOeuvreAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MaitreOeuvreAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
