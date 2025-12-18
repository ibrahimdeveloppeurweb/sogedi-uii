import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocumentProjetShowCommentComponent } from './document-projet-show-comment.component';

describe('DocumentProjetShowCommentComponent', () => {
  let component: DocumentProjetShowCommentComponent;
  let fixture: ComponentFixture<DocumentProjetShowCommentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocumentProjetShowCommentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DocumentProjetShowCommentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
