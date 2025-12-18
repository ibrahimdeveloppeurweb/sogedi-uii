import { environment } from '@env/environment';
import { Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { NgbModal, NgbOffcanvas, NgbModalRef, NgbOffcanvasRef } from '@ng-bootstrap/ng-bootstrap';
import { DocViewerComponent } from '../doc-viewer/doc-viewer.component';

@Component({
  selector: 'app-doc-tile',
  templateUrl: './doc-tile.component.html',
  styleUrls: ['./doc-tile.component.scss']
})
export class DocTileComponent implements OnInit {
  @Input() file: any;
  @Input() openInModal = false;
  @Input() viewType: 'card' | 'list' | 'table' = 'card';
  @Input() imageDisplayMode: 'viewer' | 'modal' | 'auto' = 'auto'; // Nouveau paramètre
  @Input() modalImageSize: 'sm' | 'lg' | 'xl' = 'lg'; // Taille du modal image
  
  @ViewChild('imageModalTemplate', { static: true }) imageModalTemplate!: TemplateRef<any>;
  
  publicUrl = environment.publicUrl;

  constructor(
    private modalService: NgbModal,
    private offcanvasService: NgbOffcanvas,
  ) {}

  ngOnInit(): void {}

  /**
   * Retourne l'icône ou l'image associée au fichier
   */
  getFileIcon(file: { fullPath: string }): string {
    const extension = this.getFileExtension(file.fullPath);
    const imageExtensions = ['.png', '.jpg', '.jpeg', '.gif', '.tif', '.svg', '.webp'];
    
    if (imageExtensions.includes(extension)) {
      return `${this.publicUrl}/${file.fullPath}`;
    }

    const iconMap: Record<string, string> = {
      '.txt': 'assets/icons/file-txt.svg',
      '.rtf': 'assets/icons/file-undefind.svg',
      '.xml': 'assets/icons/file-undefind.svg',
      '.pdf': 'assets/icons/file-pdf.svg',
      '.doc': 'assets/icons/file-word.svg',
      '.docx': 'assets/icons/file-word.svg',
      '.xls': 'assets/icons/file-excel.svg',
      '.xlsx': 'assets/icons/file-excel.svg',
      '.svg': 'assets/icons/file-image.svg'
    };

    return iconMap[extension] || 'assets/icons/file-undefind.svg';
  }

  /**
   * Retourne l'extension du fichier
   */
  getFileExtension(filename: string): string {
    if (!filename || filename.indexOf('.') === -1) {
      return '';
    }
    return filename.substring(filename.lastIndexOf('.')).toLowerCase();
  }

  /**
   * Vérifie si le fichier est une image
   */
  isImage(file: { fullPath: string }): boolean {
    const extension = this.getFileExtension(file.fullPath);
    const imageExtensions = ['.png', '.jpg', '.jpeg', '.gif', '.tif', '.svg', '.webp'];
    return imageExtensions.includes(extension);
  }

  /**
   * Méthode utilitaire pour obtenir le nom du fichier formaté
   */
  getFormattedFileName(file: any): string {
    if (!file) return 'Fichier sans nom';
    return file.name || file.filename || file.originalName || 'Fichier sans nom';
  }

  /**
   * Méthode utilitaire pour formater la taille du fichier
   */
  getFormattedFileSize(file: any): string {
    if (!file?.size) return '';
    
    const bytes = parseInt(file.size);
    if (isNaN(bytes)) return '';
    
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  }

  /**
   * Ouvre le fichier selon le mode configuré
   */
  onViewFile(file: { fullPath: string }): void {
    const isImageFile = this.isImage(file);
    
    // Si c'est une image et que le mode est 'modal' ou 'auto' avec openInModal
    if (isImageFile && (this.imageDisplayMode === 'modal' || 
        (this.imageDisplayMode === 'auto' && this.openInModal))) {
      this.openImageModal(file);
      return;
    }

    // Comportement standard pour les autres fichiers ou mode 'viewer'
    this.openStandardViewer(file);
  }

  /**
   * Ouvre l'image dans un modal dédié avec z-index élevé
   */
  private openImageModal(file: { fullPath: string }): void {
    const modalRef = this.modalService.open(this.imageModalTemplate, {
      animation: true,
      centered: true,
      size: this.modalImageSize,
      backdrop: true,
      keyboard: true,
      windowClass: 'image-modal-high-z' // Classe CSS pour z-index élevé
    });

    // Stocker la référence du fichier pour l'utiliser dans le template
    modalRef.componentInstance.currentFile = file;
  }

  /**
   * Ouvre le visualiseur standard (DocViewerComponent)
   */
  private openStandardViewer(file: { fullPath: string }): void {
    const modalOrOffcanvasRef: NgbModalRef | NgbOffcanvasRef = this.openInModal
      ? this.modalService.open(DocViewerComponent, {
          animation: true,
          centered: true,
          size: 'lg',
          backdrop: 'static',
          keyboard: false
        })
      : this.offcanvasService.open(DocViewerComponent, {
          animation: true,
          position: 'end',
          panelClass: 'wide-offcanvas',
          ariaLabelledBy: 'offcanvas-basic-title'
        });

    // Injecter les données dans le composant ouvert
    modalOrOffcanvasRef.componentInstance.modalRefData = {
      data: file,
      openInModal: this.openInModal
    };
  }

  /**
   * Méthode pour télécharger le fichier
   */
  downloadFile(file: any): void {
    const link = document.createElement('a');
    link.href = this.getFileIcon(file);
    link.download = this.getFormattedFileName(file);
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  /**
   * Méthode pour ouvrir le fichier dans un nouvel onglet
   */
  openFileInNewTab(file: any): void {
    window.open(this.getFileIcon(file), '_blank');
  }

  /**
   * Méthode pour obtenir le type MIME du fichier
   */
  getFileMimeType(file: { fullPath: string }): string {
    const extension = this.getFileExtension(file.fullPath);
    const mimeTypes: Record<string, string> = {
      '.pdf': 'application/pdf',
      '.doc': 'application/msword',
      '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      '.xls': 'application/vnd.ms-excel',
      '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      '.png': 'image/png',
      '.jpg': 'image/jpeg',
      '.jpeg': 'image/jpeg',
      '.gif': 'image/gif',
      '.svg': 'image/svg+xml',
      '.txt': 'text/plain'
    };
    return mimeTypes[extension] || 'application/octet-stream';
  }

  /**
   * Méthode pour vérifier si le fichier peut être prévisualisé
   */
  canPreview(file: { fullPath: string }): boolean {
    const extension = this.getFileExtension(file.fullPath);
    const previewableExtensions = ['.png', '.jpg', '.jpeg', '.gif', '.svg', '.pdf', '.txt'];
    return previewableExtensions.includes(extension);
  }

  /**
   * Méthode pour obtenir la couleur du badge selon le type de fichier
   */
  getFileTypeBadgeColor(file: { fullPath: string }): string {
    const extension = this.getFileExtension(file.fullPath);
    const colorMap: Record<string, string> = {
      '.pdf': 'danger',
      '.doc': 'primary',
      '.docx': 'primary',
      '.xls': 'success',
      '.xlsx': 'success',
      '.png': 'info',
      '.jpg': 'info',
      '.jpeg': 'info',
      '.gif': 'info',
      '.svg': 'info',
      '.txt': 'secondary'
    };
    return colorMap[extension] || 'dark';
  }
}