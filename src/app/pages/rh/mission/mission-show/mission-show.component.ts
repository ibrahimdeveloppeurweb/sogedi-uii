
import moment from 'moment';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Mission } from '@core/models/rh/mission';
import { MissionService } from '@core/services/rh/mission.service';
import { Location } from '@angular/common';
import Swal from 'sweetalert2';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { PaiementMissionService } from '@core/services/tresorerie/paiement-mission.service';
import { PaiementMission } from '@core/models/tresorerie/paiement-mission';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { MissionRapportComponent } from '../mission-rapport/mission-rapport.component';
import { MissionRepportComponent } from '../mission-repport/mission-repport.component';

@Component({
  selector: 'app-mission-show',
  templateUrl: './mission-show.component.html',
  styleUrls: ['./mission-show.component.scss']
})
export class MissionShowComponent implements OnInit, OnDestroy {
  breadCrumbItems!: Array<{}>;
  mission: Mission


  // Système de compteur temps réel
  currentTimeDisplay: { [key: string]: string } = {};
  private timeInterval: any;
  private readonly UPDATE_INTERVAL = 1000;
  currentUser: any;
  existingItineraries: any[] = [];
  vehiculeAssignes: any[] = [];
  uuid: string = null
  filesM: any[] = [];
  inFilesM: any[] = [];
  filesContentM: any;
  filesR: any[] = [];
  inFilesR: any[] = [];
  filesContentR: any;
  affiche: string = ''
  paiements: PaiementMission[] = [];


  constructor(
    private route: ActivatedRoute,
    private missionService: MissionService,
    private router: Router,
    private location: Location,
    private tokenService: TokenStorageService,
    private uploadService: FolderUploadService,
    private paiementService: PaiementMissionService,
    private modalService: NgbModal

    
  ) { 
       this.currentUser = this.tokenService.getDataToken();
      let params = this.route.snapshot.params['id'];
    const explode = params.split("_");
    this.uuid = explode[0] ? explode[0] : this.route.snapshot.params['id'];

  }

  ngOnInit(): void {
    this.getBreadCrumbItems();
    this.loadData();
    this.onChangeLoad()
  }

  ngOnDestroy(): void {
    // Nettoyer l'intervalle pour éviter les fuites mémoire
    if (this.timeInterval) {
      clearInterval(this.timeInterval);
    }
  }

  /**
  * Charger les misisons
  */
  loadData(): void  {
     this.missionService.show(this.route.snapshot.params['id']).subscribe((res:any) => {
     if (res) {
        this.mission = res;
        // Charger les itinéraires existants pour le composant
        this.existingItineraries = res.itineraires?.map((item: any) => ({
          uuid: item.uuid,
          id: item.id,
          index: item.index || 0,
          type: item.type,
          departLat: item.departLat,
          departLng: item.departLng,
          arriveLat: item.arriveLat,
          arriveLng: item.arriveLng,
          depart: item.depart,
          arrive: item.arrive,
          distance: item.distance
        })) || [];
          }
     
    })
  }

  goBack() {
    this.location.back();
  }

   edit(item) {
    this.router.navigateByUrl(`/admin/rh/missions/add/${item.uuid}`)
  }

  onPrinter(mission) {
    this.missionService.printer('SHOW', this.currentUser.uuid, mission.uuid);
  }
  // Méthode pour recevoir les changements d'itinéraires du composant enfant
  onItinerariesChange(event: any) {
  
  }

  rapport(item: Mission) {
    this.missionService.uuid = item?.uuid;
    this.missionService.edit = true;
    this.modal(MissionRapportComponent, 'modal-basic-title', 'xl', true, 'static');
  }

  repporter(item: Mission) {
     this.missionService.uuid = item?.uuid;
     this.missionService.edit = true;
      this.modal(MissionRepportComponent, 'modal-basic-title', 'xl', true, 'static');
  }

  annuler(uuid, type) {
      let title = "Voulez-vous vraiment annuler la missions."
      Swal.fire({
        title: '',
        text: title,
        showCancelButton: true,
        showCloseButton: true,
        cancelButtonText: 'Annuler',
        confirmButtonText: '<i class="ri-check-3-line"></i> Valider',
        confirmButtonColor: '#1bc943',
      }).then((willDelete) => {
        if (willDelete.dismiss) {
        } else {
          Swal.fire({
            title: "Attention en cliquant sur le bouton annulé toutes les actions dependant de la mission ne seront plus possibles.",
            text: "Voulez-vous vraiment annuler la mission ? Vous ne pourrez plus effectuer d'action sur la mission après annulation?",
            showCancelButton: true,
            confirmButtonText: '<i class="ri-check-3-line"></i> </i> Oui',
            cancelButtonText: 'Non',
            confirmButtonColor: '#1bc943',
          }).then((result: any) => {
            if (result.dismiss) {
            } else {
              Swal.fire({
                title: "Motif d'annulation",
                input: 'textarea',
                inputAttributes: {
                  autocapitalize: 'off',
                  placeholder: "Veuillez préciser le motif d'annulation"
                },
                showCancelButton: true,
                cancelButtonText: 'Annuler',
                confirmButtonText: 'Annuler <i class="fas fa-window-close"></i>',
                confirmButtonColor: 'red',
                preConfirm: (motif) => {
                },
                allowOutsideClick: () => !Swal.isLoading()
              }).then((result: any) => {
                if (result.value) {
                  const data = {
                    motif: result.value,
                    uuid: uuid
                  };
                  this.missionService.annuler(data).subscribe((res: any) => {
                    if (res.status === 'success') {
                     this.loadData();
                    }
                  });
                }
              })
            }
          });
        }
      });
    }
  
     rejet(uuid) {
      Swal.fire({
        title: 'Motif de rejet',
        input: 'textarea',
        inputAttributes: {
          autocapitalize: 'off',
          placeholder: 'Veuillez être préciser le motif de votre refus'
        },
        showCancelButton: true,
        cancelButtonText: 'Annuler',
        confirmButtonText: 'Rejeter <i class="fas fa-window-close"></i>',
        confirmButtonColor: 'green',
        preConfirm: (motif) => {
        },
        allowOutsideClick: () => !Swal.isLoading()
      }).then((result: any) => {
        if (result.value) {
          const data = {
            motif: result.value,
            uuid: uuid
          }
          this.missionService.rejete(data).subscribe((res: any) => {
            if (res.status === 'success') {
              this.loadData();
            }
          });
        }
      })
    }

  printerMission(item: Mission,type) {
   this.missionService.printer(type, this.currentUser.uuid, item.uuid);
  }

    onChangeLoad(): void {
    if(!this.mission){
    
      
      this.missionService.show(this.uuid).subscribe((res: any) => {
        if (res) {
          this.mission = res
          this.missionService.setMission(this.mission);

          this.filesContentM = this.uploadService.onLoadFiles(this.mission && this.mission.folder ? this.mission.folder : null)
           this.filesM = this.filesContentM.files;
           this.inFilesM = this.filesContentM.inFiles;

           this.filesContentR = this.uploadService.onLoadFiles(this.mission.rapport && this.mission.rapport.folder ? this.mission.rapport.folder : null)
           this.filesR = this.filesContentR.files;
           this.inFilesR = this.filesContentR.inFiles;



          this.mission.itineraires.forEach((item) => {
            const data = {
              origins: { lat: item.departLat, lng: item.departLng },
              destinations: { lat: item.arriveLat, lng: item.arriveLng },
              lieuDepart: item.depart,
              lieuArrive: item.arrive,
              distance: item.distance
            };
          })
          this.mission.calendrierMissions.forEach((item) => {
            const data = {
              origins: { lat: item.departLat, lng: item.departLng },
              destinations: { lat: item.arriveLat, lng: item.arriveLng },
              lieuDepart: item.depart,
              lieuArrive: item.arrive,
              distance: item.distance,
              renderOptions: { polylineOptions: { strokeColor: '#f4772e' } }
            };
          })
          this.mission.optionsV.forEach((item) => {
            if(item.vehicule) {
                this.vehiculeAssignes.push(item)
            }
          })
        }
      });
    }
  }
  onFormat(item){
    const date = 'Du '+ DateHelperService.getFormatFrenchDate(item.debut) + ' au ' + DateHelperService.getFormatFrenchDate(item.fin)
    return date
  }
  onLoadNoteFrais() {
    this.mission = this.mission;
  }

  onLoadPaiements(type: string) {
    this.affiche = type
    this.mission = this.mission;
    this.paiementService.index(null, null, this.mission.uuid,).subscribe(res => {
      this.paiements = res
    })
  }
  

  onDelete(mission) {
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
          const deletion = this.missionService.delete(mission.uuid).subscribe((res) => {
           this.router.navigateByUrl(`/admin/rh/missions`)
          })
        } 
      });
  
    }

  /**
  * BreadCrumb
  */
  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: 'Ressources Humaines', active: true },
      { label: 'Missions', active: true }
    ];
  }

  /**
   * Obtenir la classe CSS pour l'icône d'étape du parc auto
   */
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

  /**
   * Obtenir la classe CSS pour le badge d'étape du parc auto
   */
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

  /**
   * Obtenir la classe CSS pour le numéro d'étape de validation
   */
  getValidationStepClass(item: any, currentLevel: number): string {
      console.log("item",item,"currentLevel",currentLevel);
      
      // Si l'étape est validée
      if (item?.etat === 'VALIDE') {
        return 'bg-success';
      }
      
      // Si l'étape est rejetée
      if (item?.etat === 'REJETE') {
        return 'bg-danger';
      }
      
      // Si c'est l'étape courante (en attente)
      if (item?.niveau === currentLevel && item?.etat === 'ATTENTE'  ) {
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
      if (item?.niveau === currentLevel && item?.etat === 'ATTENTE' ) {
        return 'bg-warning-subtle text-warning';
      }
      
      // Si l'étape n'est pas encore atteinte
      if (item?.niveau > currentLevel || item?.etat === 'EN_ATTENTE') {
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
      if (item?.niveau === currentLevel && item?.etat === 'ATTENTE' ) {
        return 'EN COURS';
      }
      
      // Si l'étape n'est pas encore atteinte
      if (item?.niveau > currentLevel || !item?.etat ) {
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

    modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      windowClass: style,
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
     
    }, (reason) => {});
  }
}
