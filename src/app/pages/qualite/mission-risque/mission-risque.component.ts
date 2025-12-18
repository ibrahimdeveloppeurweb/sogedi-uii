import { Router } from '@angular/router';
// import { Router } from '@angular/router';
// import { ToastrService } from 'ngx-toastr';
import { environment } from '@env/environment';
import { Component, OnInit } from '@angular/core';
import { Demande } from '@core/models/rh/demande';
import { DIRECTION } from '@core/helpers/functions';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
// import Swal from 'sweetalert2/dist/sweetalert2.js';
import { FormBuilder, FormGroup } from '@angular/forms';
// import { ThemeOptions } from '@appRoot/theme-options';
import { GlobalComponent } from 'src/app/global-component';
// import { NgxPermissionsService } from 'ngx-permissions';
// import { Globals } from '@appRoot/theme/shared/utils/globals';
import { MissionService } from '@core/services/rh/mission.service';
import { DemandeService } from '@core/services/rh/demande.service';
import { FilterService } from '@core/services/other/filter.service';
// import { EmitterService } from '@appRoot/service/emitter.service';
// import { DemandeService } from '@appRoot/service/rh/demande.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
// import { DateHelperService } from '@appRoot/theme/shared/utils/date-helper.service';
// import { MissionAddComponent } from '@appRoot/pages/rh/mission/mission/mission-add/mission-add.component';
// import { PlanMissionAddComponent } from '@pages/rh/absence/plan-mission/plan-mission-add/plan-mission-add.component';
// import { MissionRapportComponent } from '@appRoot/pages/rh/mission/mission/mission-rapport/mission-rapport.component';

interface Mission {
  id?: number;
  code: string;
  titre: string;
  type: string;
  reference: string;
  dateDebut: Date;
  dateFin: Date;
  statut: string;
}

@Component({
  selector: 'app-mission-risque',
  templateUrl: './mission-risque.component.html',
  styleUrls: ['./mission-risque.component.scss']
})
export class MissionRisqueComponent implements OnInit {
  filter: any;
  currentUser: any;
  columns: any[] = [];
  label: boolean = false;
  autre: boolean = false;
  type: string = 'DEMANDE';
  libelle: boolean = false;
  visible: boolean = false;
  demandes : Demande[] = [];
  selectedRowKeys: any[] = [];
  selectedRowsData: any[] = [];
  counts = GlobalComponent.counts;
  publicUrl = environment.publicUrl;
  breadCrumbItems: Array<{}> = [
    { label: 'Qualité' },
    { label: 'Missions', active: true }
  ];
  filterCollapsed: boolean = false;
  designation: boolean = false;
  etatTitle: string = ""
  categorieTitle: any = ""
  nameTitle = 'Agent';
  userTitle = 'Crée le';
  labelTitle = 'Direction';
  autreTitle = 'Service';
  libelleTitle = 'Fonction';
  designationTitle = 'Grade';
  categorieRow = [];
  typeRow = [
    { label: 'MISSION Á HAUT RISQUE', value: 'DEMANDE' },
  ];
  etatRow = [
    {label: 'EN ATTENTE', value: 'ATTENTE'},
    {label: 'VALIDE', value: 'VALIDE'},
    {label: 'EN COURS', value: 'EN COURS'},
    {label: 'REJETE', value: 'REJETE'},
    {label: 'REVISION', value: 'REVISION'},
    {label: 'ANNULER', value: 'ANNULER'},
    {label: 'TERMINER', value: 'TERMINER'}
  ];
  nbreJourAbs: any;
  currentDate = new Date();
  daysFeries: any[];
  widget: any;
  // dtOptions: any = Globals.dataTable;
  user: any;

  direction = DIRECTION;

  // Variables de recherche et pagination
  searchTerm: string = '';
  currentPage: number = 1;
  pageSize: number = 10;
  totalItems: number = 0;

  // Filtres
  filterForm: FormGroup;
  typeList = [
    { label: 'MISSION Á HAUT RISQUE', value: 'DEMANDE' },
  ];

  // Données
  missions: Mission[] = [];

  constructor(
    private formBuilder: FormBuilder,
    public router: Router,
    // private toastr: ToastrService,
    private modalService: NgbModal,
    // private emitter: EmitterService,
    private tokenService: TokenStorageService,
    private filterService: FilterService,
    private demandeService: DemandeService,
    private missionService: MissionService
    // private permissionsService: NgxPermissionsService
  ) {
    this.user = JSON.parse(localStorage.getItem('sgd_token')) ? JSON.parse(localStorage.getItem('sgd_token')) : null;
    const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
    // this.permissionsService.loadPermissions(permission);

    this.demandeService.getMissionEleve('ELEVE').subscribe((res) => {
      return this.demandes = res; }, error => {}
    );
    this.initFilterForm();
  }

  ngOnInit(): void {
    // this.loadMissions();
    this.getColumns();
    const permission = this.tokenService.getPermissionToken();
    this.currentUser = this.tokenService.getDataToken();
  }

  // Initialisation du formulaire de filtre
  initFilterForm(): void {
    this.filterForm = this.formBuilder.group({
      type: ['DEMANDE'],
      code: [null],
      dateD: [null],
      dateF: [null],
      create: [null],
      count: [25],
    });
  }

  // Méthodes de filtrage
  // onFilter(): void {
  //   const filters = this.filterForm.value;
  //   console.log('Filtres appliqués:', filters);
  //   this.loadMissions(filters);
  // }

  onFilter() {
    this.filterService.type = this.type;
    this.filter = null;
    this.demandes = [];
    this.filterService.search(this.filterForm.getRawValue(), 'qualite/mission', this.currentUser.agent).subscribe(
      (res:any) => {
            // this.filter = this.filterService.filter
            // if(this.type === 'DEMANDE'){
            //   this.demandes = res.data;
            //   return this.demandes;
            // }
            console.log('Filtres appliqués:',res);
        }, err => { })
  }
  

  onResetFilter(): void {
    this.filterForm.reset();
    // this.loadMissions();
  }

  // Méthodes de chargement des données
  // loadMissions(filters?: any): void {
  //   // TODO: Implémenter le chargement des missions depuis le service avec les filtres
  //   this.missions = [
  //     {
  //       id: 1,
  //       code: 'M001',
  //       titre: 'Mission Test',
  //       type: 'HAUT_RISQUE',
  //       reference: 'REF001',
  //       dateDebut: new Date(),
  //       dateFin: new Date(),
  //       statut: 'EN_COURS'
  //     }
  //   ];
  //   this.totalItems = this.missions.length;
  // }

  // Méthodes de recherche et pagination
  onSearch(): void {
    this.currentPage = 1;
    // this.loadMissions();
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    // this.loadMissions();
  }

  // Méthodes d'action sur les missions
  onCreateMission(): void {
    // TODO: Implémenter la création d'une mission
  }

  onViewMission(mission: Mission): void {
    // TODO: Implémenter la visualisation d'une mission
    console.log('Voir mission:', mission);
  }

  onEditMission(mission: Mission): void {
    // TODO: Implémenter l'édition d'une mission
    console.log('Éditer mission:', mission);
  }

  onDeleteMission(mission: Mission): void {
    // TODO: Implémenter la suppression d'une mission
    console.log('Supprimer mission:', mission);
  }

  getColumns() {
    return this.columns = [
      { name: 'nom', caption: "Nom", datatype: 'string', alignment: "left" },
      { name: 'description', caption: "Description", datatype: 'string', alignment: "left" },
      { name: 'createdAt', caption: "Date de création", datatype: 'datetime', alignment: "left" }
    ]
  }

  // Méthodes utilitaires
  getStatusClass(status: string): string {
    switch (status.toUpperCase()) {
      case 'EN_COURS':
        return 'bg-warning';
      case 'TERMINE':
        return 'bg-success';
      case 'ANNULE':
        return 'bg-danger';
      default:
        return 'bg-info';
    }
  }

  onChangeLoad($event) {
    this.type = $event
    if($event === 'MISSION'){
      this.demandes = [];
      this.nameTitle = 'Agent';
      this.labelTitle = 'Direction';
      this.autreTitle = 'Service';
      this.libelleTitle = 'Fonction';
      this.designationTitle = 'Grade';
      this.label = true;
      this.autre = true;
      this.libelle = true;
      this.designation = true;
      this.visible = false;
      this.demandeService.getMissionEleve('ELEVE').subscribe((res) => {
        return this.demandes = res; }, error => {}
      );
    }
  }
  show(uuid) {
  //   this.router.navigate(['/admin/rh/mission/show/' + uuid]);
  }
  edit(uuid) {
  //   this.missionService.uuid = uuid;
  //   this.missionService.edit = true;
  //   this.modal(MissionAddComponent, 'modal-basic-title', 'xl', true, 'static', 'full-screen');
  }
  onExport() {
    if(this.type === 'MISSION'){
      this.missionService.export(this.user.uuid, this.filter);
    }
  }

  onPrinter() {
    if(this.type === 'DEMANDE'){
      this.missionService.printer('LISTE',  this.user.uuid, this.filter);
    }
  }
  
  add() {
    // this.openModal(PermissionAddComponent, 'lg', true, 'static', false, false, '', { edit: false })
  }

  deleteMultiple() {
    console.log("selectedRowKeys", this.selectedRowKeys);
    console.log("selectedRowsData", this.selectedRowsData);
  }
  
  // rapport(uuid) {
  //   this.missionService.uuid = uuid;
  //   this.missionService.edit = true;
  //   this.modal(MissionRapportComponent, 'modal-basic-title', 'xl', true, 'static');
  // }
  // delete(uuid) {
  //   Swal.fire({
  //     title: '',
  //     text: 'Voulez-vous vraiment supprimer cet enrégistrement ?',
  //     showCancelButton: true,
  //     showCloseButton: true,
  //     cancelButtonText: 'Annuler',
  //     confirmButtonText: '<i class="fas fa-trash-alt"></i> Supprimer ',
  //     confirmButtonColor: '#d33',
  //   }).then((willDelete) => {
  //     if (willDelete.dismiss) {
  //     } else {
  //     }
  //   });
  // }
  // printerMission(uuid, type): void {
  //   this.missionService.getPrinter(type, this.user.uuid, uuid);
  // }
  // onPrinter() {
  //   if(this.type === 'DEMANDE'){
  //     this.missionService.getPrinter('LISTE',  this.user.uuid, this.filter);
  //   }
  // }
  // onExport() {
  //   if(this.type === 'MISSION'){
  //     // this.missionService.getExport(this.user.uuid, this.filter);
  //   }
  // }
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

  handleSelectionChange(event: any) {
    this.selectedRowKeys = event.selectedRowKeys; //Tableau de id
    this.selectedRowsData = event.selectedRowsData; //Tableau d'element sélectionne1
  }
}
