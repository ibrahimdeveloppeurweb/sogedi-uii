import { Router } from '@angular/router';
import { Agent } from '@core/models/rh/agent';
// import { ThemeOptions } from '@core/theme-options';
import { Component, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FilterService } from '@core/services/other/filter.service';
// import { Globals } from '@core/theme/shared/utils/globals';
import { Besoin } from '@core/models/moyens-generaux/besoin';
import { Programme } from '@core/models/moyens-generaux/programme';
import { NgxPermissionsService } from 'ngx-permissions';
import { environment } from '@env/environment';
import { BesoinAddComponent } from './besoin/besoin-add/besoin-add.component';
import { EngagemenAddComponent } from './engagement/engagemen-add/engagemen-add.component';

import { EmitterService } from '@core/services/extra/emitter.service';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { GlobalComponent } from 'src/app/global-component';
import { RecueilBesoinService } from '@core/services/moyens-generaux/recueil-besoin.service';
import { Engagement } from '@core/models/sap-mod/engagement';
import { EngagementService } from '@core/services/moyens-generaux/engagement.service';


@Component({
  selector: 'app-besoin',
  templateUrl: './besoin.component.html',
  styleUrls: ['./besoin.component.scss']
})
export class BesoinComponent implements OnInit {
  publicUrl = environment.publicUrl;
  filter: any;
  widget: any;
  agents: Agent[];
  besoins: Besoin[]
  engagements:Engagement[]
  programmes: Programme[]
  type: string = 'BESOIN'
  titre: string = 'Liste des demandes de besoins'
  isLoading: boolean = false;
  breadCrumbItems!: Array<{}>;
  selectedRowKeys: any[] = [];
  selectedRowsData: any[] = [];
   filterForm!: UntypedFormGroup;
  visible: boolean = false;
  libelle: boolean = true;
  label: boolean = false;
  autre: boolean = false;
  designation: boolean = false;
  filterCollapsed: boolean = false;
  etatTitle: string = ""
  categorieTitle: string = ""
  affichage: string = 'RECUEIL_BESION'
  nameTitle = 'Nom et prénoms';
  userTitle = 'Crée le';
  labelTitle = 'Direction';
  autreTitle = 'Service';
  libelleTitle = 'Fonction';
  designationTitle = 'Grade';
  etatRow = []
  categorieRow = [];
  counts = GlobalComponent.counts;
  theming = GlobalComponent.theming;
  typeRow = [
    { label: 'LISTE DES BESOINS', value: 'BESOIN' },
    { label: "LISTE DES DEMANDES D'ENGAGEMENT", value: 'ENGAGEMENT' },
    // { label: 'LISTE DES BESOIN PLANIFIE', value: 'BESOIN_PLANIFIE' },
  ];
  // userSession = Globals.user;
  env = environment.production;
  event = {
    categorie: null,
    code: null,
    count: 10,
    create: null,
    dateD: null,
    dateF: null,
    etat: null,
    max: null,
    min: null,
    name: null,
    ordre: "ASC",
    type: "TOUT",
    uuid: null
  }
 

  constructor(
    public router: Router,
    // public globals: ThemeOptions,
    private modalService: NgbModal,
    private emitter: EmitterService,
     private besoinService: RecueilBesoinService,
     private engagementService: EngagementService,
    private filterService: FilterService,
    private formBuilder: UntypedFormBuilder,
    private permissionsService: NgxPermissionsService,
    ) {
      this.besoins = [];
      this.programmes = []
      this.initFilterForm()
      this.getBesoins();
      const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
      this.permissionsService.loadPermissions(permission);
    }

  ngOnInit() {
    this.getBreadCrumbItems(this.type)
    this.emitter.event.subscribe((data) => {
      if (data.action === 'BESOIN_ADD') {
        this.onChangeLoad('BESOIN');
      }else if (data.action === 'SORTI_ADD') {
        this.onChangeLoad('SORTIE');
      }
      if (data.action === 'ENGAGEMENT_ADD' || data.action === 'ENGAGGEMENT_UPDATED') {
        this.onChangeLoad('ENGAGEMENT');
      }else{}
    });
   
  }

   getBesoins() {
    this.besoins  = []
       this.besoinService.index(null, null, null, 'ATTENTE').subscribe(res => { return this.besoins = res; }, error => {});
    } 

    getEngagement() {
       this.engagements  = []
       this.engagementService.index(null, null, null,).subscribe(res => { return this.engagements = res; }, error => {});
    } 


    getBreadCrumbItems(type: any) {
    let title = 'Besoins';
    if (type === "BESOIN") {
      title = 'Besoins';
    } else if (type === "ENGAGEMENT") {
      title = 'engagement';
    } 

    this.breadCrumbItems = [
      { label: 'DEMANDES', active: true },
      { label: title, active: true }
    ];
  }

   initFilterForm() {
    this.modalService.dismissAll();
    this.filterForm = this.formBuilder.group({
      type: ['BESOIN'],
      libelle: [''],
      autre: [''],
      label: [''],
      etat: [''],
      dateD: [''],
      dateF: [''],
      count: [25]
    });
  }

  onFilter() {
    const $event = this.filterForm.getRawValue();
    this.filterService.type = this.type;
    this.filter = null
      this.filterService.type = this.type;
    this.filter = null
    this.besoins = []
    this.programmes = []
    this.engagements = []
    this.filterService.search($event, 'moyens/generaux/besoin', null).subscribe(
      res => {
        this.filter = this.filterService.filter
        if(this.type === 'BESOIN'){
          this.besoins = res.data;
          console.log('besoins',this.besoins)
          return this.besoins;
        } else if(this.type === 'ENGAGEMENT'){
          this.engagements = res;
          return this.engagements;
        }
        return null;
    }, err => { })
  }

   onChangeType($event) {
    const typeSelected: any = $event.target.value;
     console.log(typeSelected);
    this.type = typeSelected;
    this.getBreadCrumbItems(typeSelected)
    if ( this.type == "BESOIN" ) {
      this.titre = "Liste des demandes de besoins"
       this.getBesoins()
    }else if ( this.type == "ENGAGEMENT" ) {
      this.titre = "Liste des demandes d' engagements"
      this.getEngagement()
    }
   
    
  }

  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    // this.filterForm.get('type')?.setValue('ABSENCE');
  }

  deleteMultiple() {
    console.log("selectedRowKeys");
    console.log("selectedRowsData");
  }



  onChangeLoad($event) {
    this.type = $event
    if($event === 'BESOIN') {
      this.agents = [];
      this.nameTitle = 'Nom et prénoms';
      this.labelTitle = 'Direction';
      this.autreTitle = 'Service';
      this.libelleTitle = 'Fonction';
      this.designationTitle = 'Grade';
      this.label = true;
      this.autre = true;
      this.libelle = true;
      this.designation = true;
      this.visible = false;
      this.besoinService.index().subscribe((res) => {
        return this.besoins = res; }, error => {}
      );
      
    } else if($event === 'ENGAGEMENT'){
      this.engagements = [];
      this.engagementService.index(null, null).subscribe((res) => {
        return this.engagements = res; }, error => {}
      );
    } 
  }

  affiche(type: string){
    this.affichage = type
  }

  addProgramme() {
    this.modalService.dismissAll();
    // this.modal(ProgrammeBesoinAddComponent, 'modal-basic-title', 'md', true, 'static');
  }


   addBesoin() {
    this.modalService.dismissAll();
      this.besoinService.edit = false;
      this.modal(BesoinAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }

  addEngagement() {
    this.modalService.dismissAll();
      // this.engagementService.edit = false;
      // this.engagementService.setListSelect(null)
      this.modal(EngagemenAddComponent, 'modal-basic-title', 'xl', true, 'static');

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

  onPrinter() {
    if(this.type === 'BESOIN'){
      // this.besoinService.getPrinter('LISTE',  this.userSession.uuid, this.filter);
    } else if(this.type === 'PROGRAMME') {
      // this.besoinService.getPrinter('LISTE', this.userSession.uuid, this.filter);
    } else if(this.type === 'CARRIERE') {
    }  else if(this.type === 'BESOIN_PLANIFIE') {
      // this.besoinService.getPrinter('LISTE', this.userSession.uuid, this.filter);
    }
  }

  onExport() {
    if(this.type === 'BESOIN'){
      // this.besoinService.getExport(this.userSession.uuid, this.filter);
    } else if(this.type === 'PROGRAMME') {
      // this.besoinService.getExport(this.userSession.uuid, this.filter);
    } else if(this.type === 'BESOIN_PLANIFIE') {
    }
  }

  get f() { return this.filterForm.controls; }
}
