import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SortieAutorisationComponent } from './sortie-autorisation.component';

describe('SortieAutorisationComponent', () => {
  let component: SortieAutorisationComponent;
  let fixture: ComponentFixture<SortieAutorisationComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SortieAutorisationComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SortieAutorisationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
