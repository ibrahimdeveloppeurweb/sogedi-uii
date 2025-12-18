import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModeleShowComponent } from './modele-show.component';

describe('ModeleShowComponent', () => {
  let component: ModeleShowComponent;
  let fixture: ComponentFixture<ModeleShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ModeleShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModeleShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
