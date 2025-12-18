import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AccordFinancementShowComponent } from './accord-financement-show.component';

describe('AccordFinancementShowComponent', () => {
  let component: AccordFinancementShowComponent;
  let fixture: ComponentFixture<AccordFinancementShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AccordFinancementShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AccordFinancementShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
