import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RessourceDqAddComponent } from './ressource-dq-add.component';

describe('RessourceDqAddComponent', () => {
  let component: RessourceDqAddComponent;
  let fixture: ComponentFixture<RessourceDqAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RessourceDqAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RessourceDqAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
