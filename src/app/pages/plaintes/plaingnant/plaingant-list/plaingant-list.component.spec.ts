import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PlaingantListComponent } from './plaingant-list.component';

describe('PlaingantListComponent', () => {
  let component: PlaingantListComponent;
  let fixture: ComponentFixture<PlaingantListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PlaingantListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PlaingantListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
