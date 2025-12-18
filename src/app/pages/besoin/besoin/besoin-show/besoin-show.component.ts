import { Component, ElementRef, OnInit,Input, ViewChild } from '@angular/core';
// import { Globals } from '@shared/utils/globals';
import moment from 'moment';

import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { environment } from '@env/environment';
import { BesoinAddComponent } from '../besoin-add/besoin-add.component';
// import { RecueilBesoinService } from '@appRoot/service/moyens-generaux/recueil-besoin.service';
// import { Besoin } from '@appRoot/model/moyens-generaux/besoin';
import { SortieAddComponent } from '../../sortie/sortie-add/sortie-add.component';
// import { SortieService } from '@appRoot/service/moyens-generaux/sortie.service';
import Swal from 'sweetalert2';
import { SortieAutorisationComponent } from '../../sortie/sortie-autorisation/sortie-autorisation.component';
// import { EngagementService } from '@appRoot/service/moyens-generaux/engagement.service';
import { EngagemenAddComponent } from '../../engagement/engagemen-add/engagemen-add.component';
import { RecueilBesoinService } from '@core/services/moyens-generaux/recueil-besoin.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { SortieService } from '@core/services/moyens-generaux/sortie.service';


@Component({
  selector: 'app-besoin-show',
  templateUrl: './besoin-show.component.html',
  styleUrls: ['./besoin-show.component.scss']
})
export class BesoinShowComponent implements OnInit {
  file: any;
  title = '';
  besoin: any;
  ressourceList = [];
  visible: boolean = false;
  loading: boolean = false;
   currentUser: any;
  besoins_detailles: any[] = [];
  @Input() interface: string = 'GESTION';

  publicUrl = environment.publicUrl;
  @ViewChild("viewFile", { static: false }) previewFiles: ElementRef;

  constructor(
    public modale: NgbActiveModal,
    private modalService: NgbModal,
     private sortieService: SortieService,
    // private engagementService: EngagementService,
    private tokenService: TokenStorageService,
     private besoinService: RecueilBesoinService
  ) {
    // this.interface = this.besoinService.getInterface();
    this.currentUser = this.tokenService.getDataToken();
    this.getData()
  }

  ngOnInit(): void {
  }

  getData() {
     this.besoin = this.besoinService.getBesoin()  
    this.title = "Détails du besoin " + this.besoin.code

      this.besoin.options.forEach(row => {
        let data = {
          libelle: row.designation.libelle,         
          besoinUuid: this.besoin.uuid,
          optionUuid: row.uuid,
          ressourceUuid: row.designation.uuid,
          traitement: row.traitement,
          id: row.id,
          selected: false,
          qte: row.qte,
          qteV: row.qteV,
          stock: row.designation.totalQtStock
            ? row.designation.totalQtStock
            : 0,
          cout: (row.prix ? row.prix : 0) * row.qte,
          prix: row.prix,      
          listStock: row.designation.listStock,
          unite: row.designation.unite,          
        };
        this.besoins_detailles.push(data);
        console.log("aaaaaaa", this.besoins_detailles);
        
      });
  }

  edit(row) {
    this.modalService.dismissAll();
    this.besoinService.setBesoin(row);
    this.besoinService.edit = true;
    this.modal(BesoinAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }

  sortie() {
     this.modalService.dismissAll();
     this.sortieService.edit = false;
     this.sortieService.setBesoin(this.besoin);
     this.sortieService.setListSelect(this.ressourceList);
    this.modal(SortieAutorisationComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  
  onSelect(row: any) {
    if (row.selected) {
      this.ressourceList = this.ressourceList.filter(item => item !== row);
    } else {
      this.ressourceList = [...this.ressourceList, row];
    }
    this.visible = this.ressourceList.length == 0 ? false : true;
  }
  onSubStringLongName(str: string): any {
    if (str !== null) {
      if (str.length > 35) {
        return str.substring(0, 35) + ' ...';
      } else {
        return str;
      }
    } else {
      return '';
    }
  }

  addBesoin() {
    this.modalService.dismissAll();
    console.log('addBesoin',this.besoin);
    // this.engagementService.setListSelect(this.besoin);
    // this.engagementService.edit = false;
    this.modal(
      EngagemenAddComponent,
      "modal-basic-title",
      "xl",
      true,
      "static"
    );
  }
  printer(row): void {
     this.besoinService.printer('SHOW', this.currentUser.uuid, row.uuid);
  }

  delete(item) {
        const swalWithBootstrapButtons = Swal.mixin({
              customClass: { confirmButton: "btn btn-danger ms-2", cancelButton: "btn btn-light" },
              buttonsStyling: false
            });
            swalWithBootstrapButtons.fire({
              title: "Spprimer",
              text: "Voulez-vous supprimer cet enregistrement ?",
              icon: "question",
              showCancelButton: true,
              confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
              cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
              reverseButtons: true
            }).then((result) => {
              if (result.isConfirmed) {
                const deletion =  this.besoinService.getDelete(item.uuid).subscribe((res: any) => {
                  if (res.status === "success") {
                  
                    Swal.fire(
                      "",
                      "La suppression a été éffectuée avec succès !",
                      "success"
                    );
                  }
                });
               
              } else if (result.dismiss === Swal.DismissReason.cancel) {}
            });
        
    }


  
 
    /**
   * Obtenir la classe CSS pour le badge d'étape du parc auto
   */
  getStepBadgeClass( assignation: string, currentLevel: number): string {
      switch (assignation) {
        case 'ASSIGNER':
        case 'TERMINE':
          return 'bg-success-subtle text-success';
        case 'ATTENTE':
          return 'bg-warning-subtle text-warning';
        case 'REJETE':
          return 'bg-danger-subtle text-danger';
        default:
          return 'bg-secondary-subtle text-secondary';
      }
    
  }

    getValidationStepClass(item: any, currentLevel: number): string {
    // Si l'étape est validée
    if (item?.etat === 'VALIDE') {
      return 'bg-success';
    }
    
    // Si l'étape est rejetée
    if (item?.etat === 'REJETE') {
      return 'bg-danger';
    }
    
    // Si c'est l'étape courante (en attente)
    if (item?.niveau === currentLevel && item?.etat === 'ATTENTE' && this.besoin.assignation !== 'ATTENTE' ) {
      return 'bg-warning';
    }
    
    // Si l'étape n'est pas encore atteinte
    if (item?.niveau > currentLevel || item?.etat === 'EN_ATTENTE') {
      return 'bg-primary';
    }
    
    // Cas par défaut
    // return 'bg-secondary';
    return 'bg-primary';
  }


    /**
   * Obtenir la classe CSS pour le badge de validation
   */
  getValidationBadgeClass(item: any, currentLevel: number): string {
    // Si l'étape est validée
    if (item?.etat === 'VALIDE') {
      return 'bg-success-subtle text-success';
    }
    
    // Si l'étape est rejetée
    if (item?.etat === 'REJETE') {
      return 'bg-danger-subtle text-danger';
    }
    
    // Si c'est l'étape courante (en attente)
    if (item?.niveau === currentLevel && item?.etat === 'ATTENTE' && this.besoin.assignation !== 'ATTENTE') {
      return 'bg-warning-subtle text-warning';
    }
    
    // Si l'étape n'est pas encore atteinte
    if (item?.niveau > currentLevel || item?.etat === 'EN_ATTENTE'&& this.besoin.assignation !== 'ATTENTE') {
      return 'bg-primary-subtle text-primary';
    }
    
    // Cas par défaut
    // return 'bg-secondary-subtle text-secondary';
    return 'bg-primary-subtle text-primary';
  }

   /**
   * Obtenir le statut d'affichage pour la validation
   */
  getValidationStatus(item: any, currentLevel: number): string {
    // Si l'étape est validée ou rejetée, afficher l'état réel
    if (item?.etat === 'VALIDE' || item?.etat === 'REJETE') {
      return item.etat;
    }
    
    // Si c'est l'étape courante
    if (item?.niveau === currentLevel && item?.etat === 'ATTENTE' && this.besoin.assignation !== 'ATTENTE') {
      return 'EN COURS';
    }
    
    // Si l'étape n'est pas encore atteinte
    if (item?.niveau > currentLevel || !item?.etat && this.besoin.assignation !== 'ATTENTE') {
      return 'EN ATTENTE';
    }
    
    // Cas par défaut
    return item?.etat || 'EN ATTENTE';
  }

   /**
   * Obtenir la classe CSS pour la ligne de connexion
   */
  getConnectionLineClass(item: any, currentLevel: number): string {
    // Si l'étape est validée
    if (item?.etat === 'VALIDE') {
      return 'line-success';
    }
    
    // Si c'est l'étape courante
    if (item?.niveau === currentLevel) {
      return 'line-current';
    }
    
    // Cas par défaut
    return 'line-muted';
  }

   /**
     * Calculer la différence de temps depuis une date (temps réel)
     */
    getTimeDifference(date: string | Date): string {
      if (!date) return '';
      
      const startDate = moment(date);
      const now = moment();
      const diff = moment.duration(now.diff(startDate));
      
      const days = Math.floor(diff.asDays());
      const hours = diff.hours();
      const minutes = diff.minutes();
      const seconds = diff.seconds();
  
      let result = '';
      
      if (days > 0) {
        result += days === 1 ? '1 jour, ' : `${days} jours, `;
      }
      
      if (hours > 0) {
        result += `${hours} heure${hours > 1 ? 's' : ''}, `;
      }
      
      if (minutes > 0) {
        result += `${minutes} minute${minutes > 1 ? 's' : ''}, `;
      }
      
      if (seconds > 0 && days === 0 && hours === 0) {
        result += `${seconds} seconde${seconds > 1 ? 's' : ''}`;
      }
      
      return result.replace(/, $/, '') || '0 seconde';
    }

    /**
     * Calculer la différence de temps entre deux dates (statique)
     */
    getTimeDifferenceTwoDate(startDate: string | Date, endDate: string | Date): string {
      if (!startDate || !endDate) return '';
      
      const dateD = moment(startDate);
      const dateF = moment(endDate);
      const diff = moment.duration(dateF.diff(dateD));
      
      const days = Math.floor(diff.asDays());
      const hours = diff.hours();
      const minutes = diff.minutes();
      const seconds = diff.seconds();
  
      let result = '';
      
      if (days > 0) {
        result += days === 1 ? '1 jour, ' : `${days} jours, `;
      }
      
      if (hours > 0) {
        result += `${hours} heure${hours > 1 ? 's' : ''}, `;
      }
      
      if (minutes > 0) {
        result += `${minutes} minute${minutes > 1 ? 's' : ''}, `;
      }
      
      if (seconds > 0 && days === 0 && hours === 0) {
        result += `${seconds} seconde${seconds > 1 ? 's' : ''}`;
      }
      
      return result.replace(/, $/, '') || '0 seconde';
    }
  onClose(event?: any) {
    this.modale.dismiss('Close');
  }

  modal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
    }, (reason) => {
    });
  }
}
