import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { DossierPaiement } from '@core/models/projet/dossier';
import { DossierPaiementService } from '@core/services/projet/dossier.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';
import { DossierPaiementAddComponent } from '../dossier-paiement-add/dossier-paiement-add.component';
import { DossierPaiementShowComponent } from '../dossier-paiement-show/dossier-paiement-show.component';

@Component({
  selector: 'app-dossier-paiement-list',
  templateUrl: './dossier-paiement-list.component.html',
  styleUrl: './dossier-paiement-list.component.scss'
})
export class DossierPaiementListComponent implements OnInit {
  @Input() projet: any;
  @Output() reload = new EventEmitter<void>();

  dossiers: DossierPaiement[];
  theming = GlobalComponent.theming;

  constructor(
    private modalService: NgbModal,
    private dossierService: DossierPaiementService
  ) {}

  ngOnInit(): void {
    this.getDossiers();
  }

  handleSelectionChange(e: any) {
    const selectedRows = e.selectedRowsData;
  }

  getDossiers() {
    this.dossierService.index(this.projet?.uuid).subscribe({
      next:(res) =>{
        this.dossiers = res;
      }, error:(err) => {
        Swal.fire('Opération écchouée', 'Erreur lors de la recuperation des dossiers de paiement', 'error');
        console.error(err);
      },
    });
  }
  
  onAdd() {
    if (!this.projet?.contratEntreprise) {
      Swal.fire({
        title: "Aucun contrat enregistré !",
        text: `Ce projet ne dispose d'aucun contrat. Veuillez en enregistrer pour pouvoir créer un dossier de paiement.`,
        icon: "warning",
        showCloseButton: true,
        confirmButtonText: "Ok"
      }).then(result => { });
      return;
    }
    const modalRef = this.modalService.open(DossierPaiementAddComponent, { centered: true, size: 'xl', backdrop: 'static', animation: true });
    modalRef.componentInstance.modalRefData = {dossier: null, projet: this.projet, edit: false};
    modalRef.result.then((result: any) => {
      this.reload.emit();
      this.getDossiers();
    }, (reason) => {});
  }

  onEdit(dossier:DossierPaiement) {
    const modalRef = this.modalService.open(DossierPaiementAddComponent, { centered: true, size: 'xl', backdrop: 'static', animation: true });
    modalRef.componentInstance.modalRefData = {dossier: dossier, projet: this.projet, edit: true};
    modalRef.result.then((result: any) => {
      this.reload.emit();
      this.getDossiers();
    }, (reason) => {});
  }

  onShow(dossier:DossierPaiement) {
    const modalRef = this.modalService.open(DossierPaiementShowComponent, { centered: true, size: 'xl', backdrop: 'static', animation: true });
    modalRef.componentInstance.modalRefData = {dossier: dossier, projet: this.projet};
    modalRef.result.then((result: any) => {
      
    }, (reason) => {});
  }

  onSoumettre(item) {
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment soumettre ce dossier de paiement en validation?',
      icon: 'warning',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: 'Soumettre',
      confirmButtonColor: 'green',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        let data = { uuid: item.uuid }
        this.dossierService.soumettre(data).subscribe((res: any) => {
          if (res) {
            this.getDossiers();
            this.reload.emit();
          }
        });
      }
    });
  }

}
