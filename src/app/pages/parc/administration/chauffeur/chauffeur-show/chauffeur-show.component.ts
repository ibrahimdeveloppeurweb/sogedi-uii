import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Visite } from '@core/models/parc-auto/visite';
import { ActivatedRoute, Router } from '@angular/router';
import { Vidange } from '@core/models/parc-auto/vidange';
import { Vehicule } from '@core/models/parc-auto/vehicule';
import { Assurance } from '@core/models/parc-auto/assurance';
import { Chauffeur } from '@core/models/parc-auto/chauffeur';
import { Contravention } from '@core/models/parc-auto/contravention';

import Swal from 'sweetalert2';
import { environment } from '@env/environment';
import { Course } from '@core/models/rh/course';
import { Mission } from '@core/models/rh/mission';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { CourseService } from '@core/services/rh/course.service';
import { MissionService } from '@core/services/rh/mission.service';
import { VehiculeService } from '@core/services/parc-auto/vehicule.service';
import { ChauffeurService } from '@core/services/parc-auto/chauffeur.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { ChauffeurAddComponent } from '../chauffeur-add/chauffeur-add.component';
import { ContraventionService } from '@core/services/parc-auto/contravention.service';
import { ContraventionShowComponent } from '../../contravention/contravention-show/contravention-show.component';

@Component({
  selector: 'app-chauffeur-show',
  templateUrl: './chauffeur-show.component.html',
  styleUrl: './chauffeur-show.component.scss'
})
export class ChauffeurShowComponent implements OnInit {
  publicUrl = environment.publicUrl;
  action = true;
  chauffeurs: Chauffeur[] = [];
  vehicules: Vehicule[] = []; // 🔧 CORRECTION: Cette variable contiendra les véhicules du chauffeur
  courses: Course[] = [];
  missions: Mission[] = [];
  assurances: Assurance[] = [];
  vidanges: Vidange[] = [];
  visites: Visite[] = [];
  contraventions: Contravention[] = [];
  total: number = 0
  widget: any

  chauffeur: Chauffeur;
  agent:any;
  type: string = 'CHAUFFEUR'
  visible: boolean = false;
  uuidChauffeur: any
  etatTitle: string = ""
  categorieTitle: string = ""
  userTitle: string = "Crée par"
  nameTitle: string = "Nom / Raison sociale"
  etatRow = []
  categorieRow = [];
  typeRow = [
    { label: 'AGENT', value: 'AGENT' },
    { label: 'CONTRAT', value: 'CONTRAT' },
    { label: 'ABSENCE', value: 'ABSENCE' },
    { label: 'MISSION', value: 'MISSION' }
  ];
  viewFilter = false;
  isLoading = false;
  typeDefault: string = 'CHAUFFEUR';
  nbreJourAbs: any;
  currentDate = new Date();
  daysFeries: any[];
  chauffeurUuid: string;
  currentUser:any;

  constructor(
    private router: Router,
    private location: Location,
    private route: ActivatedRoute,
    private modalService: NgbModal,
    private courseService: CourseService,
    private missionService: MissionService,
    private vehiculeService : VehiculeService,
    private chauffeurService: ChauffeurService,
    private tokenService: TokenStorageService,
    private contraventionService: ContraventionService,
    private permissionsService: NgxPermissionsService,
  ){
    this.chauffeurUuid = this.route.snapshot.params['id'];
    this.currentUser = this.tokenService.getDataToken();
    this.onChangeLoad(this.type)
  }

  ngOnInit(): void {
    this.getChauffeurs();
    const permission = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permission);
  }

  goBack() {
    this.location.back();
  }

  getChauffeurs() {
    this.isLoading = true;
    this.chauffeurService.show(this.chauffeurUuid).subscribe({
      next: (res: any) => {
        if (res && res.data) {
          this.uuidChauffeur = this.chauffeurUuid;
          this.chauffeur = res.data;
          this.processVehicules(res.data);
        }
        this.isLoading = false;
      },
      error: (error) => {
        console.error(' Erreur lors du chargement:', error);
        this.isLoading = false;
        Swal.fire('Erreur', 'Impossible de charger les données du chauffeur', 'error');
      }
    });
  }

  processVehicules(chauffeurData: any) {
    this.vehicules = [];
    if (chauffeurData.vehicules && Array.isArray(chauffeurData.vehicules)) {
      this.vehicules = [...chauffeurData.vehicules]; 
    }
    else if (chauffeurData.vehicule && typeof chauffeurData.vehicule === 'object') {
      this.vehicules = [chauffeurData.vehicule]; 
    }
    
  }

  editChauffeur(chauffeur: Chauffeur) {
    const modalRef = this.modalService.open(ChauffeurAddComponent, {
      size: 'xl', centered: true, backdrop: 'static', animation: true
    })
    modalRef.componentInstance.modalRefData = { edit:true, chauffeur: chauffeur }
    modalRef.result.then((result: any) => {
      if (result) {
        this.getChauffeurs();
      }
    }).catch(() => {
    });
  }
  
  printerChauffeur(chauffeur: Chauffeur) {
    this.chauffeurService.printer('SHOW', this.currentUser.uuid, chauffeur.uuid);
  }
  
  printerAutorisation(chauffeur: Chauffeur): void {
    this.chauffeurService.printer('AUTORISATION', this.currentUser.uuid, chauffeur.uuid);
  }

  onViewFilter(bool, type?) {
    this.viewFilter = bool;
    
    switch(type) {
      case "MISSION":
        this.type = "MISSION";
        this.etatTitle = 'ETAT';
        this.etatRow = [
          { label: 'PLANIFIE', value: 'PLANIFIE' },
          { label: 'SPONTANEE', value: 'SPONTANEE' }
        ];
        break;
        
      case "COURSE":
        this.type = "COURSE";
        this.etatTitle = 'ETAT';
        this.etatRow = [
          { label: 'PLANIFIE', value: 'PLANIFIE' },
          { label: 'SPONTANEE', value: 'SPONTANEE' }
        ];
        break;
        
      case "CONTRAVENTION":
        this.type = "CONTRAVENTION";
        break;
        
      default:
        this.type = "CHAUFFEUR";
    }
    
    this.onChangeLoad(this.type);
  }

  onChangeLoad(type) {
    console.log('🔄 Changement de type:', type);
    
    switch(type) {
      case 'CHAUFFEUR':
        this.typeRow = [{ label: 'CHAUFFEUR', value: 'CHAUFFEUR' }];
        this.getChauffeurs(); 
        break;
        
      case 'MISSION':
        this.typeRow = [{ label: 'MISSION', value: 'MISSION' }];
        this.loadMissions();
        break;
        
      case 'CONTRAVENTION':
        this.typeRow = [{ label: 'CONTRAVENTION', value: 'CONTRAVENTION' }];
        this.loadContraventions();
        break;
    }
  }

  loadMissions() {
    if (this.chauffeur?.agent?.uuid) {
      this.missionService.index(null,null, null, null, null, null, this.chauffeur.agent.uuid).subscribe({
        next: (res: any) => {
          this.missions = res || [];
        },
        error: (error) => {
          console.error('Erreur chargement missions:', error);
          this.missions = [];
        }
      });
    } 
  }

 loadContraventions() {
    this.total = 0; 
    this.contraventionService.index(this.chauffeurUuid).subscribe({
      next: (res: any) => {
        this.contraventions = res || [];
        this.contraventions.forEach(item => {
          this.total += item.montant || 0;
        });
      },
      error: (error) => {
        console.error('Erreur chargement contraventions:', error);
        this.contraventions = [];
      }
    });
  }

  deleteChauffeur(chauffeur: Chauffeur) {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: { confirmButton: "btn btn-danger ms-2", cancelButton: "btn btn-light" },
      buttonsStyling: false
    });
    
    swalWithBootstrapButtons.fire({
      title: "Suppression",
      text: "Voulez-vous supprimer cet enregistrement ?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
      cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed) {
        this.chauffeurService.delete(chauffeur.uuid).subscribe({
          next:(res) => {
            if (res.status === 'success') {
              Swal.fire('Opération réussie', 'La suppression a été éffectuée avec succès !', 'success');
              this.goBack();
            }
          }, 
          error: (error) => {
            Swal.fire('Opération échouée', 'Erreur lors de la suppression du chauffeur !', 'error');
            console.error("Erreur => ", error)
          }
        });
      }
    });
  }
  retirer(item) {
  Swal.fire({
    title: '',
    text: 'Voulez-vous vraiment retirer ce véhicule à ce chauffeur ?',
    showCancelButton: true,
    showCloseButton: true,
    cancelButtonText: '<i class="ri-close-line"></i> Annuler',
    confirmButtonText: '<i class="ri-delete-bin-2-fill"></i> Supprimer',
    confirmButtonColor: '#d33',
  }).then((result: any) => {
    if (result.isConfirmed) {  
      this.chauffeurService.getRetirer(item).subscribe((res: any) => {
        if (res.status === 'success') {
          Swal.fire('', 'Véhicule retiré avec succès !', 'success');
        }
      });
    }
  });
}

  getEtatBadgeColor(etat: string): string {
    if (!etat) return 'secondary';
    
    const etatColors: { [key: string]: string } = {
      'DISPONIBLE': 'success',
      'REPARATION': 'danger',
      'EN PANNE': 'danger', 
      'PANNE': 'danger',
      'OCCUPE': 'warning',
      'INDISPONIBLE': 'warning',
      'EN MISSION': 'warning',
      'MISSION': 'warning',
      'REFORMES': 'dark'
    };
    
    return etatColors[etat] || 'secondary';
  }

  onImageError(event: any): void {
    if (event.target) {
      event.target.src = 'assets/images/avatars/vehicule.png';
      event.target.classList.add('image-error');
    }
  }
  showContravention(row) {
        this.contraventionService.setContravention(row)
        this.modal(ContraventionShowComponent, 'modal-basic-title', 'xl', true, 'static')
      }
      modal(component, type, size, center, backdrop) {
      this.modalService.open(component, {
        ariaLabelledBy: type,
        size: size,
        centered: center,
        backdrop: backdrop
      }).result.then((result: any) => {
        if (result == 'new') {
          this.contraventionService.index().subscribe(res => { return this.contraventions = res; }, error => { });
        }
      }, (reason) => { });
    }


  
}