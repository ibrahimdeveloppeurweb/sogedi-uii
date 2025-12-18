import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ControleAddComponent } from './controle-add.component';

describe('ControleAddComponent', () => {
  let component: ControleAddComponent;
  let fixture: ComponentFixture<ControleAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ControleAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ControleAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
