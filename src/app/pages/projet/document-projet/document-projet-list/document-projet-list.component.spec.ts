import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocumentProjetListComponent } from './document-projet-list.component';

describe('DocumentProjetListComponent', () => {
  let component: DocumentProjetListComponent;
  let fixture: ComponentFixture<DocumentProjetListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocumentProjetListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DocumentProjetListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
