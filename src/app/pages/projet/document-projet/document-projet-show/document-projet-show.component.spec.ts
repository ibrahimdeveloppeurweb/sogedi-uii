import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocumentProjetShowComponent } from './document-projet-show.component';

describe('DocumentProjetShowComponent', () => {
  let component: DocumentProjetShowComponent;
  let fixture: ComponentFixture<DocumentProjetShowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocumentProjetShowComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DocumentProjetShowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
