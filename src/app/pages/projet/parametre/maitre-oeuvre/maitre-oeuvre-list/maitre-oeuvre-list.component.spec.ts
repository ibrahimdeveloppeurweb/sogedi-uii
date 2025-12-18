import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaitreOeuvreListComponent } from './maitre-oeuvre-list.component';

describe('MaitreOeuvreListComponent', () => {
  let component: MaitreOeuvreListComponent;
  let fixture: ComponentFixture<MaitreOeuvreListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MaitreOeuvreListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MaitreOeuvreListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
