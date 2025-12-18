import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Agent } from '@core/models/rh/agent';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { AgentService } from '@core/services/rh/agent.service';
import { environment } from '@env/environment';
import { NgxPermissionsService } from 'ngx-permissions';
import { GlobalComponent } from 'src/app/global-component';
import { ContratAddComponent } from '../../contrat/contrat-add/contrat-add.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Router, ActivatedRoute } from '@angular/router';
import { AgentAddComponent } from '../agent-add/agent-add.component';
import Swal from 'sweetalert2';
import { Subscription } from 'rxjs';
import { Service } from '@core/models/setting/service';
import { Departement } from '@core/models/setting/departement';
import { Direction } from '@core/models/setting/direction';
import { FilterService } from '@core/services/other/filter.service';
import { Contrat } from '@core/models/rh/contrat';
import { Evaluation } from '@core/models/rh/evaluation';
import { Resiliation } from '@core/models/rh/resiliation';
import { Salaire } from '@core/models/rh/salaire';
import { Objectif } from '@core/models/rh/objectif';
import { EmitterService } from '@core/services/extra/emitter.service';
import { Globals } from '@core/helpers/globals';

export enum titles {
  AGENT       = 'Liste des agents',
  CONTRAT     = 'Liste des contrats',
  SALAIRE     = 'Liste des salaires',
  RESILIATION = 'Liste des résiliations de contrats',
  BULLETIN    = 'Liste des bulletins de salaires',
  OBJECTIF    = 'Liste des contrats objectifs',
  EVALUATION  = 'Liste des fiches d évaluation',
}
export enum types {
  AGENT       = 'AGENT',
  CONTRAT     = 'CONTRAT',
  SALAIRE     = 'SALAIRE',
  RESILIATION = 'RESILIATION',
  BULLETIN    = 'BULLETIN',
  OBJECTIF    = 'OBJECTIF',
  EVALUATION  = 'EVALUATION',
  ATTRIBUTION  = 'ATTRIBUTION',
}

@Component({
  selector: 'app-agent-list',
  templateUrl: './agent-list.component.html',
  styleUrl: './agent-list.component.scss'
})
export class AgentListComponent implements OnInit {

  
  typesEnum = types;
  currentType: types = types.AGENT;
  currentTitle: titles = titles.AGENT;
  
  currentUser: any;
  filterForm: FormGroup;
  breadCrumbItems!: Array<{}>;
  counts = GlobalComponent.counts;
  isTableView: boolean = true;
  isdeleteView: boolean = false;
  agents: Agent[];
  filter: any;
  widget: any;
  contrats: Contrat[] = [];
  evaluations: Evaluation[] = [];
  resiliations: Resiliation[] = [];
  salaires: Salaire[] = [];
  objectifs: Objectif[] = [];
  carrieres : any[] = [];
  bulletins : any[] = [];
  services: Service[];
  departements: Departement[];
  directions: Direction[];
  columns: any[] = [];
  publicUrl = environment.publicUrl;
  userSession = Globals.user;

  isLoading: boolean = false;
  filterCollapsed: boolean = false;

  selectedRowKeys: any[] = [];
  selectedRowsData: any[] = [];
  unsubscribe: Subscription[] = [];
  type : any;
  directionSelected: any;
  serviceSelected: any;
  departementSelected: any;
  id: any;
  isEditMode: boolean = false;
  typesRow = [
    { label: "AGENT", value: types.AGENT },
    { label: "SALAIRE", value: types.SALAIRE },
    // { label: "RESILIATION", value: types.RESILIATION },
    { label: "BULLETIN PAIE", value: types.BULLETIN },
    { label: "CONTRAT OBJECTIF", value: types.OBJECTIF },
    { label: "FICHE D EVALUATION", value: types.EVALUATION }
  ];
  etatsRow = [
    { label: "ACTIF", value: "ACTIF" },
    { label: "INACTIF", value: "INACTIF" },
    { label: "RESILIE", value: "RESILIE" },
    { label: "REJETE", value: "REJETE" }
  ];
  categoriesRow = [
    { label: "CDD", value: "CDD" },
    { label: "CDI", value: "CDI" },
    { label: "STAGE ECOLE", value: "STAGEP_ECO" },
    { label: "STAGE PROFESSIONNEL", value: "STAGEP_PRO" },
    { label: "PRE-EMPLOI", value: "PRE_EMPLOI" },
    { label: "CONSULTANT", value: "CONSULTANT" },
    { label: "PERSONNEL D'APPUI", value: "PERSONNEL D'APPUI" }
  ];
  theming=GlobalComponent.theming;

  constructor(
    private formBuilder: FormBuilder,
    private modalService: NgbModal,
    private tokenService: TokenStorageService,
    private permissionsService: NgxPermissionsService,
    private agentService: AgentService,
    private router: Router,
    private filterService: FilterService,
    private emitter: EmitterService,
     
  ) {
    this.initFilterForm();
    this.getColumns();
    this. getAgents();
  }

  ngOnInit(): void {
    this.getBreadCrumbItems(this.currentType);
    const permission = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permission);
    this.emitter.event.subscribe((data) => {
      if (data.action === 'AGENT_ADD') {
        this.appendToListAgent(data.payload);
      }
      if (data.action === 'AGENT_UPDATED') {
        this.updateAgent(data.payload);
      }
     
    });

  }

  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: [types.AGENT],
      code: [null],
      name: [null],
      categorie: [null],
      label: [null],
      autre: [null],
      designation: [null],
      etat: [null], 
      dateD: [null],
      dateF: [null],
      user: [null],
      count: [10],
    })
  }

 appendToListAgent(row): void {
     this.agents.unshift(row);
  }
  updateAgent(row): void {
    const index = this.agents.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.agents[index] = row;
    }
  }

  onChangeType($event) {
    const typeSelected:types = $event.target.value;
    this.currentType = typeSelected;
    this.getBreadCrumbItems(typeSelected);
  }

  onFilter() {
    const $event = this.filterForm.getRawValue();
   this.type = this.f['type'].value;
    this.filterService.type = this.type;
    this.filter = null;
    this.agents = [];
    this.contrats = [];
    this.salaires = [];
    this.objectifs = [];
    this.evaluations = [];
    console.log("filterForm", $event);
    
    this.filterService.search($event, "rh/agent", null).subscribe(
      res => {
        this.filter = this.filterService.filter;
        if (this.type === "AGENT") {
          this.agents = res.data;
        } else if (this.type === "CONTRAT") {
          this.contrats = res.data;
          this.widget = res ? res.widget : null;
        } else if (this.type === "BULLETIN") {
          this.bulletins = res.data;
        } else if (this.type === "SALAIRE") {
          this.salaires = res.data;
        } else if (this.type === "RESILIATION") {
          this.resiliations = res.data;
        } else if (this.type === "OBJECTIF") {
          this.objectifs = res.data;
        } else if (this.type === "EVALUATION") {
          this.evaluations = res.data;
        } else if (this.type === "FORMATION") {
          // No action needed
        } else if (this.type === "RECRUTEMENT") {
          // No action needed
        }
      },
      err => {}
    );
  }


  getAgents() {
    this.agents = [];
    this.agentService.index(null, null, null).subscribe(
      res => (this.agents = res),
      error => {}
    );
  }

  getBreadCrumbItems(type:types) {
    let title = 'Agents'
    if(type === types.AGENT) {
      title = 'Agents';
      this.currentTitle = titles.AGENT
    } else if(type === types.CONTRAT) {
      title = 'Contrats';
      this.currentTitle = titles.CONTRAT
    } else if(type === types.SALAIRE) {
      title = 'Salaires';
      this.currentTitle = titles.SALAIRE
    } else if(type === types.RESILIATION) {
      title = 'Résiliations';
      this.currentTitle = titles.RESILIATION
    } else if(type === types.BULLETIN) {
      title = 'Bulletin de paies';
      this.currentTitle = titles.BULLETIN
    } else if(type === types.OBJECTIF) {
      title = 'Contrats objectifs';
      this.currentTitle = titles.OBJECTIF
    } else if(type === types.EVALUATION) {
      title = 'Fiches d\'évaluation';
      this.currentTitle = titles.EVALUATION
    }

    

    this.breadCrumbItems = [
      { label: 'RH', active: true },
      { label: title, active: true }
    ];
  }

  onCreate() {
    this.router.navigateByUrl(`/admin/rh/agents/add/new`);
  }

  onAdd(type:types) {
    if(type === types.AGENT) {
       this.router.navigateByUrl(`/admin/rh/agents/add/new`)
        // this.openModal(AgentAddComponent, 'xl', true, 'static', false, false, '', { edit: false })
    } else if(type === types.CONTRAT){
      this.openModal(ContratAddComponent, 'xl', true, 'static', false, false, '',  {edit: true,});
    }
    
  }

  /**
   * Générer un modèle d'importation
   */
  onGenerateImportModel(){
      this.agentService.getGenerer();
    }

  onImport() {
    console.log("Import",this.currentUser?.uuid);
    
    this.agentService.printer("LISTE",this.currentUser?.uuid, this.filterForm.getRawValue());
    }

  onExportE() {
    this.agentService.getExportE(this.currentUser?.uuid, this.filterForm.getRawValue());
  }

  

    
    onEdit(agent: Agent) {
      this.router.navigateByUrl(`/admin/rh/agents/add/${agent.uuid}`)
        // this.openModal(AgentAddComponent, 'xl', true, 'static', false, false, '', { edit: true, agent: agent })
    }
    
      onShow(agent: Agent) {        
       this.router.navigateByUrl(`/admin/rh/agents/show/${agent.uuid}`)
      }
 
    onExport() {
        this.agentService.export(this.currentUser.uuid, this.filterForm.getRawValue());
    }

    setDirectionUuid(uuid) {
      if (uuid) {
        this.f['label'].setValue(uuid);
      } else {
        this.f['label'].setValue(null);
      }
    }
    setServiceUuid(uuid) {
      if (uuid) {
        this.f['designation'].setValue(uuid);
      } else {
        this.f['designation'].setValue(null);
      }
    }


    setDepartementUuid(uuid) {
      if (uuid) {
        this.f['autre'].setValue(uuid);
      } else {
        this.f['autre'].setValue(null);
      }
  }

 
  printerAgent(row): void {
   this.agentService.printer("SHOW", this.userSession.uuid, row.uuid);
  } 

  onDelete(agent: Agent) {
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
          const deletion = this.agentService.delete(agent.uuid).subscribe((res) => {
            if (res.status === 'success') {
              this.getAgents()
            }
          })
          this.unsubscribe.push(deletion);
        } else if (result.dismiss === Swal.DismissReason.cancel) {}
      });
  
    }

   handleSelectionChange(event: any) {
  
    this.selectedRowKeys = event.selectedRowKeys; //Tableau de id
    this.selectedRowsData = event.selectedRowsData; //Tableau d'element sélectionne1
    if (this.selectedRowsData.length > 0) {
      this.isdeleteView = true;
    }else {
      this.isdeleteView = false;
    }
  }

  deleteMultiple() {
    console.log("selectedRowKeys", this.selectedRowKeys);
    console.log("selectedRowsData", this.selectedRowsData);
  }

  getColumns() {
    return this.columns = [
      { name: 'matricule', dataField: 'matricule', caption: "Matricule", datatype: 'string', alignment: "left" },
      { name: 'nom', dataField: 'nom', caption: "Nom et prénons", datatype: 'string', alignment: "left" },
      { name: 'text', dataField: 'text', caption: "Direction/Département", datatype: 'string', alignment: "left" },
      { name: 'fonction', dataField: 'fonction', caption: "Fonction", datatype: 'string', alignment: "left" },
      { name: 'profession', dataField: 'profession', caption: "Profession", datatype: 'string', alignment: "left" },      
      { name: 'email', dataField: 'email', caption: "Email", datatype: 'string', alignment: "left" },      
      { name: 'contact', dataField: 'contact', caption: "Contact", datatype: 'string', alignment: "left" },
      { name: 'contact', dataField: 'etat', caption: "Etat", datatype: 'string', alignment: "left" }
    ]
  }

    openModal(
    content:any, size?: 'sm' | 'md' | 'lg' | 'xl' | string, 
    centered:boolean=true, 
    backdrop?:boolean | 'static', 
    fullscreen?:boolean, 
    scrollable?:boolean,
    windowClass?:string,  
    datas?: any
  ) {
    const modalRef = this.modalService?.open(
      content, 
      {
        ariaLabelledBy:'modal-basic', 
        size:size, centered:centered, 
        backdrop: backdrop, 
        windowClass:windowClass, 
        fullscreen:fullscreen, 
        scrollable:scrollable, 
        animation: true
      }
    );
    
    modalRef.componentInstance.modalRefData = datas;
    modalRef.result.then((result: any) => {
      if(result === 'Success') {
        this.getAgents();
      }
    }, (reason) => {});
  }

    onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    this.filterForm.get('type')?.setValue('USER');
  }
   get f() { return this.filterForm.controls; }
  
  getEtatBadgeColor(etat: string) {
    switch (etat?.toUpperCase()) {
      case 'ACTIF':
        return 'success';
      case 'INACTIF':
        return 'secondary';
      case 'RESILIE':
        return 'warning';
      case 'REJETE':
        return 'danger';
      default:
        return 'primary';
    }
  }

}
