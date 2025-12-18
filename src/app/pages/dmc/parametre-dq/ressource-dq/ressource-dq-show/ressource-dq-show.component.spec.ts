import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RessourceDqShowComponent } from './ressource-dq-show.component';

describe('RessourceDqShowComponent', () => {
  let component: RessourceDqShowComponent;
  let fixture: ComponentFixture<RessourceDqShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RessourceDqShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RessourceDqShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
