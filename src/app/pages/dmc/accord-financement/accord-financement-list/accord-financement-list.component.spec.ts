import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AccordFinancementListComponent } from './accord-financement-list.component';

describe('AccordFinancementListComponent', () => {
  let component: AccordFinancementListComponent;
  let fixture: ComponentFixture<AccordFinancementListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AccordFinancementListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AccordFinancementListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
