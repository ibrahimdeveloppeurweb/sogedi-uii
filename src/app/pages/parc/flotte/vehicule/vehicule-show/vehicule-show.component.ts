import { FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Assurance } from '@core/models/parc-auto/assurance';
import { Chauffeur } from '@core/models/parc-auto/chauffeur';
import { Consommation } from '@core/models/parc-auto/consommation';
import { Contravention } from '@core/models/parc-auto/contravention';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';

import { Agent } from '@core/models/rh/agent';
import { Course } from '@core/models/rh/course';
import { Mission } from '@core/models/rh/mission';
import { Location} from '@angular/common';
import { Visite } from '@core/models/parc-auto/visite';
import { Patente } from '@core/models/parc-auto/patente';
import { Rapport } from '@core/models/parc-auto/rapport';
import { Vidange } from '@core/models/parc-auto/vidange';
import { Vehicule } from '@core/models/parc-auto/vehicule';
import { Reparation } from '@core/models/parc-auto/reparation';
import { Stationnement } from '@core/models/parc-auto/stationnement';
import { AssuranceService } from '@core/services/parc-auto/assurance.service';
import { ChauffeurService } from '@core/services/parc-auto/chauffeur.service';
import { ReparationService } from '@core/services/parc-auto/reparation.service';
import { ConsommationService } from '@core/services/parc-auto/consommation.service';
import { ContraventionService } from '@core/services/parc-auto/contravention.service';
import { StationnementService } from '@core/services/parc-auto/stationnement.service';
import { RapportVehiculeService } from '@core/services/parc-auto/rapport-vehcicule.service';

import { environment } from '@env/environment';
import { Globals } from '@core/helpers/globals';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CourseService } from '@core/services/rh/course.service';
import { MissionService } from '@core/services/rh/mission.service';
import { DevisService } from '@core/services/parc-auto/devis.service';
import { VisiteService } from '@core/services/parc-auto/visite.service';
import { PatenteService } from '@core/services/parc-auto/patente.service';
import { VidangeService } from '@core/services/parc-auto/vidange.service';
import { VehiculeService } from '@core/services/parc-auto/vehicule.service';

import { VehiculeAddComponent } from '../vehicule-add/vehicule-add.component';
import { VisiteAddComponent } from '@pages/parc/administration/visite/visite-add/visite-add.component';
import { VisiteShowComponent } from '@pages/parc/administration/visite/visite-show/visite-show.component';
import { VidangeShowComponent } from '@pages/parc/administration/vidange/vidange-show/vidange-show.component';
import { AssuranceAddComponent } from '@pages/parc/administration/assurance/assurance-add/assurance-add.component';
import { ReparationAddComponent } from '@pages/parc/maintenance/reparation/reparation-add/reparation-add.component';
import { AssuranceShowComponent } from '@pages/parc/administration/assurance/assurance-show/assurance-show.component';
import { ConsommationAddComponent } from '@pages/parc/consommation/consommation/consommation-add/consommation-add.component';
import { ConsommationShowComponent } from '@pages/parc/consommation/consommation/consommation-show/consommation-show.component';
import { ContraventionShowComponent } from '@pages/parc/administration/contravention/contravention-show/contravention-show.component';
import { PatenteShowComponent } from '@pages/parc/administration/patente/patente-show/patente-show.component';
import { StationnementShowComponent } from '@pages/parc/administration/stationnement/stationnement-show/stationnement-show.component';

@Component({
  selector: 'app-vehicule-show',
  templateUrl: './vehicule-show.component.html',
  styleUrl: './vehicule-show.component.scss'
})
export class VehiculeShowComponent implements OnInit {

  vehicule: Vehicule;
  file: any;
  courses: Course[] = [];
  columns: any[] = [];
  missions: Mission[] = [];
  patentes: Patente[] = []
  agents: Agent[] = []
  chauffeurs: Chauffeur[] = [];
  visites: Visite[] = [];
  vidanges: Vidange[] = [];
  assurances: Assurance[] = [];
  rapports: Rapport[] = [];
  reparations: Reparation[] = [];
  contraventions: Contravention[] = [];
  stationnements: Stationnement[] = []
  consommations: Consommation[] = [];

  publicUrl = environment.publicUrl;
  filter: any;
  form: FormGroup;
  total: 0;
  immatriculation: string = "";
  title: string = "";
  edit: boolean = false;
  type: string = "VEHICULE";
  submit: boolean = false;
  visible: boolean = false;
  etatTitle: string = "ETAT";
  categorieTitle: string = "";
  userTitle: string = "Crée par";
  nameTitle: string = "Libellé";
  libelleTitle: string = ''
  designationTitle: string = ''
  etatName: boolean = true
  Etatdesignation: Boolean = false
  EtatLibelle: Boolean = false
  etatRow = [];
  categorieRow = [];
  viewFilter = false;
  dtOptions: any = {};
  widget: any;
  typeVehi: string;
  typeDefault:any;
  userSession = Globals.user;

  selectedRowKeys: any[] = [];
  selectedRowsData: any[] = [];

  typeRow = [{ label: "VEHICULE", value: "VEHICULE" }];
  faker = [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }, { id: 5 }];

  @ViewChild("viewFile", { static: false }) previewFiles: ElementRef;

  constructor(
    public router: Router,
    private location: Location,
    private route: ActivatedRoute,
    private modalService: NgbModal,
    private devisService: DevisService,
    private visiteService: VisiteService,
    private courseService: CourseService,
    private missionService: MissionService,
    private assuranceService: AssuranceService,

    private vidangeService: VidangeService,
    private patenteService: PatenteService,
    private vehiculeService: VehiculeService,
    private chauffeurService: ChauffeurService,
    private reparationService: ReparationService,
    private consommationService: ConsommationService,
    private stationnementService: StationnementService,
    private contraventionService: ContraventionService,
    private rapportVehiculeService: RapportVehiculeService,
  ) {
  }
  ngOnInit(): void {
    this.getVehicule();
    this.getColumns();
  }
  getVehicule() {  
      this.vehiculeService.show(this.route.snapshot.params['id']).subscribe((res: any) => {
        if (res) {
          this.vehicule = res.data;
        }
    })                 
  }  
  onEdit(row) {
      this.vehiculeService.uuid = row.uuid;
      this.vehiculeService.edit = true;
      this.modal(VehiculeAddComponent, 'modal-basic-title', 'xl', true, 'static');
    }                   

  getEtatBadgeColor(etat) {
      let color='';
      if(etat === 'DISPONIBLE'){
        color= 'success'
      }else if(etat === 'REPARATION' || 'EN PANNE'){
        color= 'danger'
      }else if(etat === 'OCCUPE' || 'INDISPONIBLE'|| 'EN MISSION'){
        color= 'warning'
      }else if(etat === 'REPARATION'){
        color='dark'
      }
      return color;
  }
  onChangeLoad(type) {
    if (type === "INTERVENTION") {
      this.typeRow = [{ label: "INTERVENTION", value: "INTERVENTION" }];
      this.typeDefault = 'INTERVENTION'
      this.etatName = false
      this.reparationService.index(this.route.snapshot.params['id']).subscribe((res: any) => {
          if (res) {
            res.forEach(element =>{
              if(element.devis) {
                this.total += (element.devis.montant + element.devis.totalRessource)
              }
            })
            return (this.reparations = res);
          }
        });
    } else if (type === "VIDANGE") {
      this.typeRow = [{ label: "VIDANGE", value: "VIDANGE" }];
      this.typeDefault = 'VIDANGE'
      this.etatName = true
      this.nameTitle = 'Numéro de vidange'
      this.etatRow = [
        { label: 'ACTIF', value: 'ACTIF' },
        { label: 'INACTIF', value: 'INACTIF' }
      ];
      this.vidangeService.index(this.route.snapshot.params['id']).subscribe((res: any) => {
          if (res) {
            return (this.vidanges = res);
          }
        });
    } else if (type === "VEHICULE") {
      this.typeRow = [{ label: "VEHICULE", value: "VEHICULE" }];
      this.typeDefault = 'VEHICULE'
      this.vehiculeService.show(this.route.snapshot.params['id']).subscribe((res: any) => {
          if (res) {
            this.typeVehi = this.checkType(res.data.type)
            return (this.vehicule = res.data);
          }
        });
    } else if (type === "COURSE") {
      this.typeRow = [{ label: "COURSE", value: "COURSE" }];
      this.typeDefault = 'COURSE'
      this.etatName = false
      this.courseService.index(null, this.route.snapshot.params['id']).subscribe((res: any) => {
          if (res) {
            return (this.courses = res);
          }
        });
    } else if (type === "MISSION") {
      this.typeRow = [{ label: "MISSION", value: "MISSION" }];
      this.typeDefault = 'MISSION'
      this.missionService.index(null, null, null, null, this.route.snapshot.params['id']).subscribe((res: any) => {
          if (res) {
            return (this.missions = res);
            
          }
        });
    } else if (type === "CONSOMMATION") {
      this.typeDefault = 'CONSOMMATION'
      this.etatName = false
      this.typeRow = [{ label: "CONSOMMATION", value: "CONSOMMATION" }];
      this.consommationService.index(this.route.snapshot.params['id'],null).subscribe((res: any) => {
          if (res) {
            let montant = 0;
            let distance = 0;
            let kilometrage = 0;
            let quantite = 0;
            res.forEach(item => {
                montant +=item.montant;
                distance +=item.distance;
                quantite +=item.quantite;
                kilometrage +=item.kilometrage;
            })
            this.widget = {
                montant,
                distance,
                quantite,
                kilometrage
            }
            return (this.consommations = res);
          }
        });
    } else if (type === "CONTRAVENTION") {
      this.typeRow = [{ label: "CONTRAVENTION", value: "CONTRAVENTION" }];
      this.typeDefault = 'CONSOMMATION'
      this.etatName = false
      this.contraventionService.index(null, this.route.snapshot.params['id']).subscribe((res: any) => {
          if (res) {
            let montant = 0;
            let total = 0;
            res.forEach(item => {
                montant +=item.montant;
                total +=item.total;
            })
            this.widget = {
                montant,
                total
            }
          return this.contraventions = res;
          }
        });
    } else if (type === "ASSURANCE") {
      this.typeRow = [{
         label: "ASSURANCE", value: "ASSURANCE" }
        ];
      this.etatRow = [
        { label: 'ACTIF', value: 'ACTIF' },
        { label: 'INACTIF', value: 'INACTIF' }
      ];
      this.etatName = true
      this.EtatLibelle = true
      this.assuranceService.index(this.route.snapshot.params['id']).subscribe((res: any) => {
          if (res) {
            return (this.assurances = res);
          }
        });
    } else if (type === "RAPPORT") {
      this.typeRow = [{ label: "COURSE", value: "RAPPORT" }];
      this.typeDefault = 'COURSE'
      this.rapportVehiculeService.index(this.route.snapshot.params['id']).subscribe((res: any) => {
          if (res) {
            return (this.rapports = res);
          }
        });
    } else if (type === "VISITE") {
      this.typeRow = [{ label: "VISITE", value: "VISITE" }];
      this.typeDefault = 'VISITE'
      this.etatRow = [
        { label: 'ACTIF', value: 'ACTIF' },
        { label: 'INACTIF', value: 'INACTIF' }
      ];
      this.etatName = true
      this.EtatLibelle = true
      this.visiteService.index(this.route.snapshot.params['id']).subscribe((res: any) => {
          if (res) {
            return (this.visites = res);
          }
        });
    } else if (type === "AGENT") {
        this.typeRow = [{ label: "AGENT", value: "AGENT" }];
        this.typeDefault = 'AGENT'
        this.etatRow = [
          { label: 'DISPONIBLE', value: 'DISPONIBLE' },
          { label: 'INDISPONIBLE', value: 'INDISPONIBLE' }
        ];
        this.etatName = false
        this.EtatLibelle = false
        
        const vehiculeId = this.route.snapshot.params['id'];
        this.vehiculeService.show(vehiculeId).subscribe((res: any) => {
          if (res && res.data) {
            this.agents = [];
          }
      });
    } else if (type === "CHAUFFEUR") {
      this.typeRow = [{ label: "CHAUFFEUR", value: "CHAUFFEUR" }];
      this.typeDefault = 'CHAUFFEUR'
      this.etatRow = [
        {label: 'DISPONIBLE', value: 'DISPONIBLE'},
        {label: 'INDISPONIBLE', value: 'INDISPONIBLE'}
      ];
      this.etatName = false
      this.EtatLibelle = false
      this.nameTitle = 'Compagnie'
      this.libelleTitle = 'Numéro de visite'
      
      const vehiculeId = this.route.snapshot.params['id'];
      this.vehiculeService.show(vehiculeId).subscribe((res: any) => {
        if (res && res.data) {
          this.chauffeurs = [];
          
          if (res.data.chauffeur && typeof res.data.chauffeur === 'object') {
            this.chauffeurs = [res.data.chauffeur];
          }
          else if (res.data.chauffeurs && Array.isArray(res.data.chauffeurs)) {
            this.chauffeurs = res.data.chauffeurs;
          }
        } 
      });

    } else if (type === "STATIONNEMENT") {
      this.typeRow = [{ label: "STATIONNEMENT", value: "STATIONNEMENT" }];
      this.typeDefault = 'STATIONNEMENT'
      this.etatRow = [
        { label: 'ACTIF', value: 'ACTIF' },
        { label: 'INACTIF', value: 'INACTIF' }
      ];
      this.etatName = true
      this.EtatLibelle = false
      this.nameTitle = 'Fournisseur'
      this.libelleTitle = "Immatriculation vehicule"
      this.stationnementService.index(this.route.snapshot.params['id']).subscribe((res: any) => {
          if (res) {
            return (this.stationnements = res);
          }
        });
    } else if (type === "PATENTE") {
      this.typeRow = [{ label: "PATENTE", value: "CHAUFFEUR" }];
      this.typeDefault = 'PATENTE'
      this.etatRow = [
        { label: 'ACTIF', value: 'ACTIF' },
        { label: 'INACTIF', value: 'INACTIF' }
      ];
      this.etatName = true
      this.EtatLibelle = false
      this.nameTitle = 'Fournisseur'
      this.libelleTitle = "Immatriculation vehicule"
      this.patenteService.index(this.route.snapshot.params['id']).subscribe((res: any) => {
          if (res) {
            return (this.patentes = res);
          }
        });
          console.log(this.patentes)
 
    }
  }
  checkType(type) {
    switch(type) {
      case 'AUCUN':
        return 'AUCUN';  
      break;
      case 'SERVICE':
        return 'VEHICULE DE SERVICE';  
      break;
      case 'POOL_MISSION':
        return 'VEHICULE DE POOL-MISSION';  
      break;
      case 'FONCTION':
        return 'VEHICULE FONCTION';  
      break;
      case 'POOL':
        return 'VEHICULE DE POOL';  
      break;
      case 'LIAISON':
        return 'VEHICULE DE LIAISON';  
      break;
      case 'PROJET':
        return 'VEHICULE DE PROJET';  
      break;     
      default:
        return '';
    }
  }
  onViewFilter(bool, type?) {
    this.viewFilter = bool;
    if (type == "MISSION") {
      this.type = "MISSION";
      this.onChangeLoad(this.type);
    } else if (type == "INTERVENTION") {
      this.type = "INTERVENTION";
      this.onChangeLoad(this.type);
    } else if (type == "VIDANGE") {
      this.type = "VIDANGE";
      this.onChangeLoad(this.type);
    } else if (type == "VISITE") {
      this.type = "VISITE";
      this.onChangeLoad(this.type);
    } else if (type == "CONTRAVENTION") {
      this.type = "CONTRAVENTION";
      this.onChangeLoad(this.type);
    } else if (type == "ASSURANCE") {
      this.type = "ASSURANCE";
      this.onChangeLoad(this.type);
    } else if (type == "CONSOMMATION") {
      this.type = "CONSOMMATION";
      this.onChangeLoad(this.type);
    } else if (type == "COURSE") {
      this.type = "COURSE";
      this.onChangeLoad(this.type);
    } else if (type == "AGENT") {
      this.type = "AGENT";
      this.onChangeLoad(this.type);
    } else if (type == "CHAUFFEUR") {
      this.type = "CHAUFFEUR";
      this.onChangeLoad(this.type);
    } else if (type == "STATIONNEMENT") {
      this.type = "STATIONNEMENT";
      this.onChangeLoad(this.type);
    } else if (type == "PATENTE") {
      this.type = "PATENTE";
      this.onChangeLoad(this.type);
    }
  }

  goBack() {
    this.location.back();
  }
  showVisite(row) {
    this.visiteService.setVisite(row);
    this.modal(VisiteShowComponent, "modal-basic-title", "lg", true, "static");
  }
  showVidange(row) {
    this.vidangeService.setVidange(row)
    this.modal(VidangeShowComponent, 'modal-basic-title', 'lg', true, 'static')
  }
  printerVidange(row): void {
    this.vidangeService.printer('SHOW', this.userSession.uuid, row.uuid);
  }
  showContravention(row) {
    this.contraventionService.setContravention(row)
    this.modal(ContraventionShowComponent, 'modal-basic-title', 'lg', true, 'static')
  }
  showPatente(row) {
    this.patenteService.setPatente(row)
    this.modal(PatenteShowComponent, 'modal-basic-title', 'xl', true, 'static')
  }
  showStationnement(row) {
    this.stationnementService.setStationnement(row)
    this.modal(StationnementShowComponent, 'modal-basic-title', 'xl', true, 'static')
  }
  printerContravention(row): void {
    this.contraventionService.printer(
      "SHOW",
      this.userSession.uuid,
      row.uuid
    );
  }
  showAssurance(row) {
    this.assuranceService.setAssurance(row);
    this.modal(AssuranceShowComponent,"modal-basic-title","xl",true,"static");
  }
  
  showConsommation(row) {
    this.consommationService.setConsommation(row);
    this.modal(
      ConsommationShowComponent,
      "modal-basic-title",
      "lg",
      true,
      "static"
    );
  }

  editReparation(row) {
    this.reparationService.setReparation(row);
    this.reparationService.edit = true;
    this.modal(
      ReparationAddComponent,
      "modal-basic-title",
      "xl",
      true,
      "static"
    );
  }
  showFile(file) {
    this.vehiculeService.setFile(file);
    console.log(file);
    this.file = this.vehiculeService.getFile();
    console.log(this.file);
    this.modal(this.previewFiles, "modal-basic-title", "xl", true, "static");
  }

  editVehicule() {
    this.vehiculeService.setVehicule(this.vehicule);
    this.vehiculeService.edit = true;
    this.modal(VehiculeAddComponent, "modal-basic-title", "xl", true, "static");
  }
  editVisite(row) {
    this.visiteService.setVisite(row);
    this.visiteService.edit = true;
    this.modal(VisiteAddComponent, "modal-basic-title", "xl", true, "static");
  }
  editAssurence(row) {
    this.assuranceService.setAssurance(row);
    this.assuranceService.edit = true;
    this.modal(
      AssuranceAddComponent,
      "modal-basic-title",
      "xl",
      true,
      "static"
    );
  }
  editVidange(row) {}

  editConsommation(row) {
    this.consommationService.setConsommation(row);
    this.consommationService.edit = true;
    this.modal(
      ConsommationAddComponent,
      "modal-basic-title",
      "xl",
      true,
      "static"
    );
  }
  getColumns() {
    return this.columns = [
        { name: 'code', dataField: 'code', caption: "Code", datatype: 'string', alignment: "left" },
        { name: 'numero', dataField: 'numero', caption: "N° de la carte de visite", datatype: 'string', alignment: "left" },
        {
            name: 'vehicule',
            dataField: 'vehicule',
            caption: "Véhicule",
            datatype: 'string',
            alignment: "left",
            calculateCellValue: (row: any) => {
                return row.vehicule
                    ? `${row.vehicule.immatriculation || ''} ${row.vehicule.detail || ''}`.trim()
                    : '';
            }
        },
        { name: 'tiers', dataField: 'tiers.nom', caption: "Réaliser par", datatype: 'string', alignment: "left" },
        {   name: 'dateRen', 
            dataField: 'dateRen',
            caption: "A rénouveler le", 
            datatype: 'string', 
            alignment: "left",
         },
        { 
            name: 'montant',
            dataField: 'facture.montant',
            caption: "Montant",
            datatype: 'number',
            alignment: "left",
            calculateCellValue: (row: any) => {
                return row.facture && row.facture.montant
                    ? `${row.facture.montant.toLocaleString()} XOF`
                    : '0 XOF';
            }
        },
        {   
            name: 'etat',
            dataField: 'etat',
            caption: "Statut",
            datatype: 'string',
            alignment: "left",
            cellTemplate: (cellElement, cellInfo) => {
                const etat = cellInfo.data.etat;
                let badgeClass = '';
                if (etat === 'ACTIF') {
                    badgeClass = 'badge bg-success text-success';
                } else if (etat === 'INACTIF') {
                    badgeClass = 'badge bg-Warning text-Warning';
                } else {
                    badgeClass = 'badge bg-danger';
                }
                cellElement.innerHTML = `<span class="${badgeClass}">${etat || ''}</span>`;
            }
        }
    ]
  }
  handleSelectionChange(event: any) {
    this.selectedRowKeys = event.selectedRowKeys; 
    this.selectedRowsData = event.selectedRowsData; 
  }
  modal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
    }, (reason) => { });
  }

}
