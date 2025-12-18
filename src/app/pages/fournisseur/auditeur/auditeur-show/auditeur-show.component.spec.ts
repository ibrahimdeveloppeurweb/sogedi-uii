import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AuditeurShowComponent } from './auditeur-show.component';

describe('AuditeurShowComponent', () => {
  let component: AuditeurShowComponent;
  let fixture: ComponentFixture<AuditeurShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AuditeurShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AuditeurShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
