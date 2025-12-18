import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AvenantListComponent } from './avenant-list.component';

describe('AvenantListComponent', () => {
  let component: AvenantListComponent;
  let fixture: ComponentFixture<AvenantListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AvenantListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AvenantListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
