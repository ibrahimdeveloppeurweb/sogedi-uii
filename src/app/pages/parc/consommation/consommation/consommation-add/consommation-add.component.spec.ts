import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsommationAddComponent } from './consommation-add.component';

describe('ConsommationAddComponent', () => {
  let component: ConsommationAddComponent;
  let fixture: ComponentFixture<ConsommationAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ConsommationAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConsommationAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
