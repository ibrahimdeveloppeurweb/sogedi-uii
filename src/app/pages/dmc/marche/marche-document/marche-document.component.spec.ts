import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarcheDocumentComponent } from './marche-document.component';

describe('MarcheDocumentComponent', () => {
  let component: MarcheDocumentComponent;
  let fixture: ComponentFixture<MarcheDocumentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MarcheDocumentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MarcheDocumentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
