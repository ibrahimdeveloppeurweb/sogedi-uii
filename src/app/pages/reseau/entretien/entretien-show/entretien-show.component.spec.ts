import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EntretienShowComponent } from './entretien-show.component';

describe('EntretienShowComponent', () => {
  let component: EntretienShowComponent;
  let fixture: ComponentFixture<EntretienShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EntretienShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EntretienShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
