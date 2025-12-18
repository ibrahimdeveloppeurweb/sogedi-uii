import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AccordFinancementAddComponent } from './accord-financement-add.component';

describe('AccordFinancementAddComponent', () => {
  let component: AccordFinancementAddComponent;
  let fixture: ComponentFixture<AccordFinancementAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AccordFinancementAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AccordFinancementAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
