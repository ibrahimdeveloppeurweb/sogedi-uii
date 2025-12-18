import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FonctionShowComponent } from './fonction-show.component';

describe('FonctionShowComponent', () => {
  let component: FonctionShowComponent;
  let fixture: ComponentFixture<FonctionShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FonctionShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FonctionShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
