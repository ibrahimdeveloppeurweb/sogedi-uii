import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MembreProjetAddComponent } from './membre-projet-add.component';

describe('MembreProjetAddComponent', () => {
  let component: MembreProjetAddComponent;
  let fixture: ComponentFixture<MembreProjetAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MembreProjetAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MembreProjetAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
