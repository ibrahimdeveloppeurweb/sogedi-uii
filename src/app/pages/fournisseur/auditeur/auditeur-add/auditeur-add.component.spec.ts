import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AuditeurAddComponent } from './auditeur-add.component';

describe('AuditeurAddComponent', () => {
  let component: AuditeurAddComponent;
  let fixture: ComponentFixture<AuditeurAddComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AuditeurAddComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AuditeurAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
