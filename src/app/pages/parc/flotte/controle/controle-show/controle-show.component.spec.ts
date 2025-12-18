import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ControleShowComponent } from './controle-show.component';

describe('ControleShowComponent', () => {
  let component: ControleShowComponent;
  let fixture: ComponentFixture<ControleShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ControleShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ControleShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
