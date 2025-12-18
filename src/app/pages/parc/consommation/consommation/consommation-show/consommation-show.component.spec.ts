import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsommationShowComponent } from './consommation-show.component';

describe('ConsommationShowComponent', () => {
  let component: ConsommationShowComponent;
  let fixture: ComponentFixture<ConsommationShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ConsommationShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConsommationShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
