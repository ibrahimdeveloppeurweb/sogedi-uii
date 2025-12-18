import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarchePublicationComponent } from './marche-publication.component';

describe('MarchePublicationComponent', () => {
  let component: MarchePublicationComponent;
  let fixture: ComponentFixture<MarchePublicationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MarchePublicationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MarchePublicationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
