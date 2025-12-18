import { Vidange } from '@core/models/parc-auto/vidange';
import { Assurance } from './../../../core/models/parc-auto/assurance';
import { Chauffeur } from './../../../core/models/parc-auto/chauffeur';
import { Visite } from '@core/models/parc-auto/visite';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { EmitterService } from '@core/services/extra/emitter.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { FilterService } from '@core/services/other/filter.service';
import { NgxPermissionsService } from 'ngx-permissions';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ChauffeurAddComponent } from './chauffeur/chauffeur-add/chauffeur-add.component';
import { VidangeAddComponent } from './vidange/vidange-add/vidange-add.component';
import { VisiteAddComponent } from './visite/visite-add/visite-add.component';

export enum titles {
  CHAUFFEUR = 'Liste des chauffeurs',
  ASSURANCE = 'Liste des assurances',
  PATENTE = 'Liste des patentes',
  STATIONNEMENT = 'Liste des stationnements',
  VIDANGE = 'Liste des vidanges',
  VISITE = 'Liste des visites',
  CONTRAVENTION  = 'Liste des contraventions',
}
export enum types {
  CHAUFFEUR = 'CHAUFFEUR',
  ASSURANCE = 'ASSURANCE ',
  VIDANGE = 'VIDANGE ',
  VISITE = 'VISITE',
  STATIONNEMENT = 'STATIONNEMENT',
  PATENTE = 'PATENTE',
  CONTRAVENTION = 'CONTRAVENTION ',
}

@Component({
  selector: 'app-administration',
  templateUrl: './administration.component.html',
  styleUrl: './administration.component.scss'
})
export class AdministrationComponent implements OnInit{

typesRow = [
  { label: "CHAUFFEUR ", value: types.CHAUFFEUR },
  { label: "ASSURANCE", value: types.ASSURANCE },
  { label: "VIDANGE", value: types.VIDANGE },
  { label: "VISITE", value: types.VISITE },
];


  counts: any;
  typesEnum = types;
  currentType: types = types.CHAUFFEUR;
  currentTitle: titles = titles.CHAUFFEUR;
  breadCrumbItems!: Array<{}>;
  vidanges: Vidange[] = [];
  chauffeurs: Chauffeur[] = [];
  assurances: Assurance[] = [];
  
  
  filterForm: FormGroup;
  visites: Visite[] = [];
  filter: any;
  type : any;
  isLoading: boolean = false;
  filterCollapsed: boolean = false;

  constructor(
    private modalService: NgbModal,
    private emitter: EmitterService,
    private formBuilder: FormBuilder,
    private filterService: FilterService,
    private tokenService: TokenStorageService,
    private permissionsService: NgxPermissionsService,
      
  ){
      this.initFilterForm()

  }
    ngOnInit() {
      this.getBreadCrumbItems(this.currentType);
      const permission = this.tokenService.getPermissionToken();
      this.permissionsService.loadPermissions(permission);
      this.emitter.event.subscribe((data) => {
      if (data.action === 'CHAUFFEUR_ADD') {
        this.appendToListChauffeur(data.payload);
      }
      if (data.action === 'CHAUFFEUR_UPDATED') {
        this.updateChauffeur(data.payload);
      }
      if (data.action === 'VIDANGE_ADD') {
        this.appendToListVidanges(data.payload);
      }
      if (data.action === 'VIDANGE_UPDATED') {
        this.updateVidange(data.payload);
      }
     
    });

    }

  initFilterForm() {
      this.filterForm = this.formBuilder.group({
        type: [types.CHAUFFEUR],
        matricule: [null],
        dateD: [null],
        dateF: [null],
        user: [null],
        count: [10],
      })
    }
  appendToListChauffeur(row): void {
     this.chauffeurs.unshift(row);
  }
  
  updateChauffeur(row): void {
    const index = this.chauffeurs.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.chauffeurs[index] = row;
    }
  }
  // vidange liste and updated
  appendToListVidanges(row): void {
    this.vidanges.unshift(row);
  }
  updateVidange(row): void {
    const index = this.vidanges.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.vidanges[index] = row;
    }
  }
  onFilter() {
    const $event = this.filterForm.getRawValue();
   this.type = this.f['type'].value;
    this.filterService.type = this.type;
    this.filter = null;
    this.chauffeurs= [];
    this.assurances = [];
    this.vidanges = [];
    this.visites = [];
    
    this.filterService.search($event, 'parc/vehicule', null).subscribe(
      res => {
        this.filter = this.filterService.filter;
        if (this.type === "CHAUFFEUR") {
          this.chauffeurs = res.data;
        } else if (this.type === "ASSURANCE") {
          this.assurances = res.data;
        }else if (this.type ==="VIDANGE"){
          this.vidanges = res.data;
        }else if (this.type ==="VISITE"){
          this.visites = res.data;
        }
      },
      err => {}
    );
  }
 

  onChangeType($event) {
      const typeSelected:types = $event.target.value;
      this.currentType = typeSelected;
      this.getBreadCrumbItems(typeSelected);
  }

  getBreadCrumbItems(type:types) {
      let title = 'Chauffeurs'
      if(type === types.CHAUFFEUR) {
        title = 'Chauffeurs';
        this.currentTitle = titles.CHAUFFEUR
      } else if(type === types.ASSURANCE) {
        title = 'Assurances';
        this.currentTitle = titles.ASSURANCE
        
      } else if(type === types.VIDANGE) {
        title = 'Vidanges';
        this.currentTitle = titles.VIDANGE
      }else if(type === types.VISITE) {
        title = 'Visites';
        this.currentTitle = titles.VISITE
      }

      this.breadCrumbItems = [
        { label: 'PARC', active: true },
        { label: title, active: true }
      ];
  }
  onAdd(type:types) {
    if(type === types.CHAUFFEUR){
      this.openModal(ChauffeurAddComponent, 'lg', true, 'static', false, false, '',  {edit: false,});
    }else if(type === types.VIDANGE) {
      this.openModal(VidangeAddComponent, 'xl', true, 'static', false, false, '',  {edit: true,});
    }else if(type === types.VISITE) {
      this.openModal(VisiteAddComponent, 'xl', true, 'static', false, false, '',  {edit: true,});
    }
  }
  onGenerateImportModel() {
  }
  onImport() {
  }
  onExport() {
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
        ;
      }
    }, (reason) => {});
  }

    onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    this.filterForm.get('type')?.setValue('USER');
  }
   get f() { return this.filterForm.controls; }

}
