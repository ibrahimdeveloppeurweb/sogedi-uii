import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CertificatShowComponent } from './certificat-show.component';

describe('CertificatShowComponent', () => {
  let component: CertificatShowComponent;
  let fixture: ComponentFixture<CertificatShowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CertificatShowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CertificatShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
