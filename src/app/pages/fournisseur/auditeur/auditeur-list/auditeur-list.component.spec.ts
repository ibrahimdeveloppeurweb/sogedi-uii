import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AuditeurListComponent } from './auditeur-list.component';

describe('AuditeurListComponent', () => {
  let component: AuditeurListComponent;
  let fixture: ComponentFixture<AuditeurListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AuditeurListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AuditeurListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
