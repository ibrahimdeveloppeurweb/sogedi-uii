import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocumentProjetAddCommentComponent } from './document-projet-add-comment.component';

describe('DocumentProjetAddCommentComponent', () => {
  let component: DocumentProjetAddCommentComponent;
  let fixture: ComponentFixture<DocumentProjetAddCommentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocumentProjetAddCommentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DocumentProjetAddCommentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
