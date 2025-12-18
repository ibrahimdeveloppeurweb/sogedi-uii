import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { GestionFichierService } from '@core/services/gestion-fichier/gestion-fichier.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-share-management',
  templateUrl: './share-management.component.html',
  styleUrls: ['./share-management.component.scss']
})
export class ShareManagementComponent implements OnInit {
  @Input() modalRefData: any;

  loading: boolean = false;
  selectedItem: any = null;
  shares: any[] = [];
  title: string = 'Gestion des partages';

  permissionLabels = {
    read: { label: 'Lecture', color: 'success', icon: 'ri-eye-line' },
    write: { label: 'Écriture', color: 'warning', icon: 'ri-edit-line' },
    admin: { label: 'Admin', color: 'danger', icon: 'ri-settings-line' }
  };

  constructor(
    public modal: NgbActiveModal,
    private gestionFichierService: GestionFichierService
  ) {}

  ngOnInit(): void {
    this.selectedItem = this.modalRefData?.item;
    if (this.selectedItem) {
      this.title = `Partages de: ${this.selectedItem.name}`;
      this.loadShares();
    }
  }

  loadShares(): void {
    if (!this.selectedItem?.key) return;

    this.loading = true;
    this.gestionFichierService.getFolderShares(this.selectedItem.key).subscribe({
      next: (shares) => {
        this.shares = shares || [];
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading shares:', error);
        this.loading = false;
        this.showErrorMessage('Erreur lors du chargement des partages');
      }
    });
  }

  revokeShare(share: any): void {
    Swal.fire({
      title: 'Confirmer la révocation',
      text: `Êtes-vous sûr de vouloir révoquer l'accès de ${share.user.name} ?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Oui, révoquer',
      cancelButtonText: 'Annuler',
      confirmButtonColor: '#dc3545'
    }).then((result) => {
      if (result.isConfirmed) {
        this.performRevokeShare(share);
      }
    });
  }

  private performRevokeShare(share: any): void {
    const formData = new FormData();
    const revokeData = {
      uuid: this.selectedItem.key,
      user: share.user.uuid
    };
    formData.append('data', JSON.stringify(revokeData));

    this.gestionFichierService.revokeFolderFileShare(formData).subscribe({
      next: (response) => {
        this.showSuccessMessage(`Accès révoqué pour ${share.user.name}`);
        this.loadShares(); // Reload shares
      },
      error: (error) => {
        console.error('Error revoking share:', error);
        this.showErrorMessage('Erreur lors de la révocation');
      }
    });
  }

  getPermissionInfo(permission: string): any {
    return this.permissionLabels[permission] || { 
      label: permission, 
      color: 'secondary', 
      icon: 'ri-question-line' 
    };
  }

  isExpired(expiresAt: string): boolean {
    if (!expiresAt) return false;
    return new Date(expiresAt) < new Date();
  }

  onClose(): void {
    this.modal.close('closed');
  }

  private showSuccessMessage(message: string): void {
    Swal.fire('Succès', message, 'success');
  }

  private showErrorMessage(message: string): void {
    Swal.fire('Erreur', message, 'error');
  }
}