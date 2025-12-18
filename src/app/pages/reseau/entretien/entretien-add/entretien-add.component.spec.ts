import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EntretienAddComponent } from './entretien-add.component';

describe('EntretienAddComponent', () => {
  let component: EntretienAddComponent;
  let fixture: ComponentFixture<EntretienAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EntretienAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EntretienAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
