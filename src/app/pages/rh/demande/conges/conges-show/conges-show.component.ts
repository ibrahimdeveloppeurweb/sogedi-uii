import moment from 'moment';
import { Location } from '@angular/common';
import { Conge } from '@core/models/rh/conge';
import { environment } from '@env/environment';
import { Demande } from '@core/models/rh/demande';
import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgxPermissionsService } from 'ngx-permissions';
import { ActivatedRoute, Router } from '@angular/router';
import { CongeService } from '@core/services/rh/conge.service';
import { DemandeService } from '@core/services/rh/demande.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { VALIDATEUR } from '@core/helpers/functions';
import { CongesAddComponent } from '../conges-add/conges-add.component';

@Component({
  selector: 'app-conges-show',
  templateUrl: './conges-show.component.html',
  styleUrl: './conges-show.component.scss'
})
export class CongesShowComponent implements OnInit {
  title: string = '';
  uuid: string = null;
  planConge: Conge;
  demande: Demande;
  nbreJourAbs: any;
  currentUser: any;
  currentDate = new Date();
  daysFeries: any[];
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;
  breadCrumbItems!: Array<{}>;
  publicUrl = environment.publicUrl;  
  type: string = '';
  
  validateur = VALIDATEUR;

  constructor(
    private location: Location,
    private route: ActivatedRoute,
    private modalService: NgbModal,
    private congeService: CongeService,
    private demandeService: DemandeService,
    private tokenService: TokenStorageService,
    private uploadService: FolderUploadService,
    private permissionsService: NgxPermissionsService,
  ) {
    this.currentUser = this.tokenService.getDataToken();
  }

  ngOnInit(): void {
    this.getConge();
    this.getBreadCrumbItems();
  }

  goBack() {
    this.location.back();
  }

  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: 'Absence', active: true },
      { label: 'Congés', active: true }
    ];
  }

  getConge() {
    console.log('params', this.route.snapshot.params['type']);
    this.type = this.route.snapshot.params['type'];

    if (this.type === 'conges') {
      this.congeService.show(this.route.snapshot.params['id']).subscribe((res: any) => {
        if (res) {
          this.planConge = res.data;
          this.demande = this.planConge.demande;
          const user = this.planConge.agent != undefined ? this.planConge.agent.nom : '';
          this.title = 'Détail de la planification des conges de ' + user;
          this.filesContent = this.uploadService.onLoadFiles(this.planConge.folder);
          this.files = this.filesContent.files;
          this.inFiles = this.filesContent.inFiles;
          
          // ✅ Les valeurs initiales sont déjà dans le modèle (debutD, nbJourD, finD)
          console.log('Valeurs initiales depuis le backend:', {
            debutD: this.planConge.debutD,
            nbJourD: this.planConge.nbJourD,
            finD: this.planConge.finD
          });
        }
      });
    } else if (this.type === 'demande-conge') {
      this.demandeService.show(this.route.snapshot.params['id']).subscribe((res: any) => {
        if (res) {
          this.planConge = res;
          this.demande = this.planConge.demande;
          const user = this.planConge.conges.agent != undefined ? this.planConge.conges.agent.nom : '';
          this.planConge.agent = this.planConge.conges.agent;
          this.title = 'Détail de la planification des conges de ' + user;
          this.filesContent = this.uploadService.onLoadFiles(this.planConge.folder);
          this.files = this.filesContent.files;
          this.inFiles = this.filesContent.inFiles;
          
          console.log('Valeurs initiales depuis le backend:', {
            debutD: this.planConge.debutD,
            nbJourD: this.planConge.nbJourD,
            finD: this.planConge.finD
          });
        }
      });
    }
  }

  /**
   * ✅ Vérifier si le congé a été modifié
   * Compare les valeurs actuelles (debut, fin, nbJour) avec les valeurs initiales (debutD, finD, nbJourD)
   */
  hasBeenModified(): boolean {
    // Si les valeurs initiales n'existent pas, pas de modification
    if (!this.planConge?.debutD || !this.planConge?.finD || !this.planConge?.nbJourD) {
      return false;
    }
    
    // Normaliser les dates pour la comparaison
    const debutActuel = moment(this.planConge?.debut).format('YYYY-MM-DD');
    const finActuel = moment(this.planConge?.fin).format('YYYY-MM-DD');
    const debutInitial = moment(this.planConge?.debutD).format('YYYY-MM-DD');
    const finInitial = moment(this.planConge?.finD).format('YYYY-MM-DD');
    
    // Vérifier si au moins une valeur a changé
    const dateDebutChanged = debutActuel !== debutInitial;
    const dateFinChanged = finActuel !== finInitial;
    const nbJourChanged = this.planConge?.nbJour !== this.planConge?.nbJourD;
    
    return dateDebutChanged || dateFinChanged || nbJourChanged;
  }

  /**
   * ✅ Vérifier si la date de début a été modifiée
   */
  isDebutModified(): boolean {
    if (!this.planConge?.debutD) return false;
    const debutActuel = moment(this.planConge?.debut).format('YYYY-MM-DD');
    const debutInitial = moment(this.planConge?.debutD).format('YYYY-MM-DD');
    return debutActuel !== debutInitial;
  }

  /**
   * ✅ Vérifier si la date de fin a été modifiée
   */
  isFinModified(): boolean {
    if (!this.planConge?.finD) return false;
    const finActuel = moment(this.planConge?.fin).format('YYYY-MM-DD');
    const finInitial = moment(this.planConge?.finD).format('YYYY-MM-DD');
    return finActuel !== finInitial;
  }

  /**
   * ✅ Vérifier si le nombre de jours a été modifié
   */
  isNbJourModified(): boolean {
    if (!this.planConge?.nbJourD) return false;
    return this.planConge?.nbJour !== this.planConge?.nbJourD;
  }

  onClose() {
    // this.modalNg.close();
  }

  onCalcDaysWork(startDate, endDate): any {
    const day = moment(startDate);
    this.nbreJourAbs = 0;
    while (day.isSameOrBefore(endDate, 'day')) {
      if (day.day() !== 0 && day.day() !== 6) { this.nbreJourAbs++; }
      day.add(1, 'd');
    }
    return this.onCheckDate(startDate, endDate);
  }

  onCheckDate(debut, fin) {
    this.daysFeries.forEach((item) => {
      if (new Date(item).getDay() !== 0 && new Date(item).getDay() !== 6) {
        if (new Date(item) > new Date(debut) && new Date(item) < new Date(fin)) {
          this.nbreJourAbs = this.nbreJourAbs - 1;
        } else {
          this.nbreJourAbs = this.nbreJourAbs;
        }
      }
    });
    return this.nbreJourAbs;
  }

  onEdit(conge: Conge) {
    this.openModal(CongesAddComponent, 'xl', true, 'static', false, false, '', { edit: true, conge: conge });
  }
  
  onPrint(conge: Conge) {
    this.congeService.printer('SHOW', this.currentUser.uuid, conge.uuid);
  }
  
  onDelete(conge: Conge) {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: { confirmButton: "btn btn-danger ms-2", cancelButton: "btn btn-light" },
      buttonsStyling: false
    });
    swalWithBootstrapButtons.fire({
      title: "Suppresion",
      text: "Voulez-vous supprimer cet enregistrement ?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
      cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed) {
        const deletion = this.congeService.delete(conge.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            this.goBack();
          }
        });
      } else if (result.dismiss === Swal.DismissReason.cancel) {}
    });
  }
  
  openModal(
    content: any, size?: 'sm' | 'md' | 'lg' | 'xl' | string, 
    centered: boolean = true, 
    backdrop?: boolean | 'static', 
    fullscreen?: boolean, 
    scrollable?: boolean,
    windowClass?: string,  
    datas?: any
  ) {
    const modalRef = this.modalService?.open(
      content, 
      {
        ariaLabelledBy: 'modal-basic', 
        size: size, centered: centered, 
        backdrop: backdrop, 
        windowClass: windowClass, 
        fullscreen: fullscreen, 
        scrollable: scrollable, 
        animation: true
      }
    );
    
    modalRef.componentInstance.modalRefData = datas;
    modalRef.result.then((result: any) => {
      if (result === 'Success') {
        this.getConge();
      }
    }, (reason) => {});
  }

  getStepIconClass(type: string, assignation: string, currentLevel: number): string {
    if (type === 'parc') {
      switch (assignation) {
        case 'ASSIGNER':
        case 'TERMINE':
          return 'bg-success';
        case 'ATTENTE':
          return 'bg-warning';
        case 'REJETE':
          return 'bg-danger';
        default:
          return 'bg-secondary';
      }
    }
    return 'bg-secondary';
  }

  getStepBadgeClass(type: string, assignation: string, currentLevel: number): string {
    if (type === 'parc') {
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
    return 'bg-secondary-subtle text-secondary';
  }

  getValidationStepClass(item: any, currentLevel: number): string {
    if (item?.etat === 'VALIDE') {
      return 'bg-success';
    }
    
    if (item?.etat === 'REJETE') {
      return 'bg-danger';
    }
    
    if (item?.niveau === currentLevel && item?.etat === 'ATTENTE') {
      return 'bg-warning';
    }
    
    if (item?.niveau > currentLevel || item?.etat === 'EN_ATTENTE') {
      return 'bg-primary';
    }
    
    return 'bg-primary';
  }

  getValidationBadgeClass(item: any, currentLevel: number): string {
    if (item?.etat === 'VALIDE') {
      return 'bg-success-subtle text-success';
    }
    
    if (item?.etat === 'REJETE') {
      return 'bg-danger-subtle text-danger';
    }
    
    if (item?.niveau === currentLevel && item?.etat === 'ATTENTE') {
      return 'bg-warning-subtle text-warning';
    }
    
    if (item?.niveau > currentLevel || item?.etat === 'EN_ATTENTE') {
      return 'bg-primary-subtle text-primary';
    }
    
    return 'bg-primary-subtle text-primary';
  }

  getValidationStatus(item: any, currentLevel: number): string {
    if (item?.etat === 'VALIDE' || item?.etat === 'REJETE') {
      return item.etat;
    }
    
    if (item?.niveau === currentLevel && item?.etat === 'ATTENTE') {
      return 'EN COURS';
    }
    
    if (item?.niveau > currentLevel || !item?.etat) {
      return 'EN ATTENTE';
    }
    
    return item?.etat || 'EN ATTENTE';
  }

  getConnectionLineClass(item: any, currentLevel: number): string {
    if (item?.etat === 'VALIDE') {
      return 'line-success';
    }
    
    if (item?.niveau === currentLevel) {
      return 'line-current';
    }
    
    return 'line-muted';
  }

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
}