import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocumentProjetAddComponent } from './document-projet-add.component';

describe('DocumentProjetAddComponent', () => {
  let component: DocumentProjetAddComponent;
  let fixture: ComponentFixture<DocumentProjetAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocumentProjetAddComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DocumentProjetAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
