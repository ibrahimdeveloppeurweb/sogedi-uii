import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Document } from '@core/models/extra/document';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import { DocumentProjetAddComponent } from '../document-projet-add/document-projet-add.component';
import { DocumentService } from '@core/services/other/document.service';
import Swal from 'sweetalert2';
import { DocumentProjetShowComponent } from '../document-projet-show/document-projet-show.component';
import { DocumentProjetAddCommentComponent } from '../document-projet-add-comment/document-projet-add-comment.component';
import { DocumentProjetShowCommentComponent } from '../document-projet-show-comment/document-projet-show-comment.component';

@Component({
  selector: 'app-document-projet-list',
  templateUrl: './document-projet-list.component.html',
  styleUrl: './document-projet-list.component.scss'
})
export class DocumentProjetListComponent implements OnInit {
  @Input() projet: any;
  @Input() entityUuid: string
  @Output() reload = new EventEmitter<void>();

  documents: Document[] = [];
  theming = GlobalComponent.theming;

  constructor(
    private modalService: NgbModal,
    private documentService: DocumentService
  ) {}

  ngOnInit(): void {
    
  }

  handleSelectionChange(e: any) {
    const selectedRows = e.selectedRowsData;
  }

  onUpdateList(doc) {
    const index = this.documents.findIndex((x:any) => {return x.uuid === doc.uuid;});
    if (index !== -1) {
      this.documents.splice(index, 1);
    }
  }
  
  onAdd() {
    const modalRef = this.modalService.open(DocumentProjetAddComponent, { centered: true, size: 'xl', backdrop: 'static', animation: true });
    modalRef.componentInstance.modalRefData = {dossier: null, projet: this.projet, edit: false};
    modalRef.result.then((result: any) => {
      this.reload.emit();
      this.onUpdateList(result.data);
    }, (reason) => {});
  }

  onEdit(doc:Document) {
    const modalRef = this.modalService.open(DocumentProjetAddComponent, { centered: true, size: 'xl', backdrop: 'static', animation: true });
    modalRef.componentInstance.modalRefData = {
      doc: doc, 
      projet: this.projet, 
      edit: true,
      newVersion: true,
    };
    modalRef.result.then((result: any) => {
      this.reload.emit();
      this.onUpdateList(result.data);
    }, (reason) => {});
  }

  onShow(doc:Document) {
    const modalRef = this.modalService.open(DocumentProjetShowComponent, { centered: true, size: 'xl', backdrop: 'static', animation: true });
    modalRef.componentInstance.modalRefData = {doc: doc, projet: this.projet};
    modalRef.result.then((result: any) => {
      
    }, (reason) => {});
  }

  deleteDocument(item) {
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment supprimer cet enrégistrement ?',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: 'Supprimer <i class="fas fa-trash-alt"></i>',
      confirmButtonColor: '#d33',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        this.documentService.delete(item.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            const index = this.documents.findIndex((x) => {
              return x.uuid === item.uuid;
            });
            if (index !== -1) {
              this.documents.splice(index, 1);
            }
            Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
          }
        });
      }
    });
  }

  addComment(item) {
    console.log(item)
    this.documentService.setDocument(item)
    this.modal(DocumentProjetAddCommentComponent, 'modal-basic-title', 'md', true, 'static');
  }

  showComments(item) {
    console.log(item)
    this.documentService.setDocument(item)
    this.modal(DocumentProjetShowCommentComponent, 'modal-basic-title', 'xl', true, 'static');
  }

  relance(item) {
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment faire une relance pour ce document ?',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: 'Valider <i class="fas fa-check"></i>',
      confirmButtonColor: '#1bc943',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        this.documentService.relance(item.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            Swal.fire('', 'La relance a été éffectuée avec succès !', 'success');
          }
        });
      }
    });
  }

  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {}, (reason) => {});
  }

}