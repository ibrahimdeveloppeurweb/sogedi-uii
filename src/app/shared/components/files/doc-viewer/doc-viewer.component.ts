import { Component, OnInit } from '@angular/core';
import { environment } from '@env/environment';
import { NgbActiveModal, NgbActiveOffcanvas } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-doc-viewer',
  templateUrl: './doc-viewer.component.html',
  styleUrls: ['./doc-viewer.component.scss']
})
export class DocViewerComponent implements OnInit {
  file!: { name: string; fullPath: string; [key: string]: any };
  title = '';
  fileUrl = '';
  isPdf = false;
  isImage = false;
  isLoading = true;
  hasError = false;
  openInModal = false;
  publicUrl = environment.publicUrl;
  theming = GlobalComponent.theming;


  modalRefData = { data: null, openInModal: false };

  constructor(
    private modal?: NgbActiveModal,
    private offcanvas?: NgbActiveOffcanvas
  ) {}

  ngOnInit(): void {
    if (!this.modalRefData.data) {
      console.error('Aucun fichier fourni.');
      this.hasError = true;
      this.isLoading = false;
      return;
    }

    this.file = this.modalRefData.data;
    this.openInModal = this.modalRefData.openInModal ?? false;
    this.title = this.file.name;

    // ✅ Encode correctement l'URL pour éviter les erreurs
    this.fileUrl = encodeURI(`${this.publicUrl}/${this.file.fullPath}`);

    console.log(this.fileUrl)

    const extension = this.getFileExtension(this.file.fullPath);
    this.isImage = ['.png', '.jpg', '.jpeg', '.gif', '.tif', '.svg'].includes(extension);
    this.isPdf = extension === '.pdf';

    this.checkFileAccess();
  }

  checkFileAccess(): void {
    fetch(this.fileUrl, { method: 'HEAD' })
      .then(response => {
        this.hasError = !response.ok;
        this.isLoading = false;
      })
      .catch(() => {
        this.hasError = true;
        this.isLoading = false;
      });
  }

  getFileExtension(filename: string): string {
    if (!filename || filename.indexOf('.') === -1) return '';
    return filename.substring(filename.lastIndexOf('.')).toLowerCase();
  }

  onClose(action?: string): void {
    if (this.openInModal && this.modal) {
      this.modal.close(action);
    } else if (this.offcanvas) {
      this.offcanvas.close(action);
    }
  }

  onDocLoaded(event: any): void {
    console.log('Document chargé:', event);
    this.isLoading = false;
    this.hasError = false;
  }

  onDocError(event: any): void {
    console.error('Erreur lors du chargement du document:', event);
    this.hasError = true;
    this.isLoading = false;
  }
}
