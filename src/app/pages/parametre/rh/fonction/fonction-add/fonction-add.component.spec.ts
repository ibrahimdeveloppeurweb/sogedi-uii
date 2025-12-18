import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FonctionAddComponent } from './fonction-add.component';

describe('FonctionAddComponent', () => {
  let component: FonctionAddComponent;
  let fixture: ComponentFixture<FonctionAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FonctionAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FonctionAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
