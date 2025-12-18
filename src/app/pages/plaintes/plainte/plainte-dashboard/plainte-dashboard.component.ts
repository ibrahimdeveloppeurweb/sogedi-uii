import { Pnd } from '@core/models/projet/pnd';
import { Router } from '@angular/router';
import { environment } from '@env/environment';
// import { Globals } from '@shared/utils/globals';
import { Component, OnInit } from '@angular/core';
import { Programme } from '@core/models/projet/programme';
// import { ThemeOptions } from '@appRoot/theme-options';
import { FilterService } from '@core/services/other/filter.service';
import { GroupeProjet } from '@core/models/projet/groupe-projet';
import { ParService } from '@core/services/indemnisation/par.service';
import { PlainteService } from '@core/services/plainte/plainte.service';
import { FormField } from '@shared/components/search/search.component';
import { CategoriePlainteService } from '@core/services/plainte/categorie-plainte.service';
import { CaracteristiquePlainteService } from '@core/services/plainte/caracteristique-plainte.service';

@Component({
  selector: 'app-plainte-dashboard',
  templateUrl: './plainte-dashboard.component.html',
  styleUrls: ['./plainte-dashboard.component.scss']
})
export class PlainteDashboardComponent implements OnInit {
  filter: any;
  nbrGP?: number = 0;
  nbrP?: number = 0;
  nbrPA?: number = 0;
  nbrPT?: number = 0;
  nbrPE?: number = 0;
  nbrPS?: number = 0;
  montantP?: number = 0;
  montantPA?: number = 0;
  montantPT?: number = 0;
  montantPE?: number = 0;
  montantPS?: number = 0;
  totalMB = 0;
  groupe: GroupeProjet;
  etatRow = [];
  pnds: Pnd[] = [];
  categorieRow = [];
  plaintes = [];
  groupes: GroupeProjet[] = [];
  projets: GroupeProjet[] = [];
  programmes: Programme[] = [];
  // userSession = Globals.user;
  env = environment.production;
  // dtOptions: any = Globals.dataTable;
  etatTitle: string = ""; com
  categorieTitle: string = "";
  nameTitle: string = "Libellé";
  userTitle: string = "Crée par";
  type: string = 'GROUPE-PROJET';

  titleHeading: string = 'Groupes de projet d\'exécution'
  titleDescription: string = 'Liste des groupes de projet d\'exécution'
  filterData: any;
  searchProgrammes = [];
  regions = [];
  departements = [];
  unites = [];
  dtz = [];
  bailleurs = [];

  typeRow = [
    { label: "PLAINTE", value: "PLAINTE" }
  ];

  countRow = [
    { key: "0", value: "Tout" },
    { key: "1", value: "1" },
    { key: "5", value: "5" },
    { key: "10", value: "10" },
    { key: "25", value: "25" },
    { key: "50", value: "50" },
    { key: "100", value: "100" },
    { key: "200", value: "200" }
  ];

  parRow: any[] = []
  carcteristiqueRow: any[] = []

  inputs: FormField<string>[] = [
    new FormField<string>({
      controlType: "dropdown",
      key: 'categorie',
      label: 'Catégorie plainte',
      multiple: true,
      options: this.categorieRow,
      groups: ['FONCTIONNEMENT', 'BLACKLIST', 'COMPLET', 'INCOMPLET', 'PLAINTE'],
      top: true,
      column: 3
    }),
    new FormField<string>({
      controlType: "dropdown",
      key: 'caracteristique',
      label: 'Caractéristiques des plaintes',
      multiple: true,
      options: this.carcteristiqueRow,
      groups: ['FONCTIONNEMENT', 'BLACKLIST', 'COMPLET', 'INCOMPLET', 'PLAINTE'],
      top: true,
      column: 3
    }),
    new FormField<string>({
      controlType: "dropdown",
      key: 'par',
      label: 'PAR',
      multiple: true,
      options: this.parRow,
      groups: ['FONCTIONNEMENT', 'BLACKLIST', 'COMPLET', 'INCOMPLET', 'PLAINTE',],
      top: true,
      column: 3
    }),
    new FormField<string>({
      controlType: "dropdown",
      key: 'etat',
      label: 'Etat',
      options: [
        { key: "EN COURS", value: "EN COURS" },
        { key: "CLOTURÉE", value: "CLOTURER" }
      ],
      groups: ['PLAINTE'],
      top: false,
      column: 3
    }),
    new FormField<string>({
      controlType: "textbox",
      key: 'dateCreation',
      type: 'date',
      label: 'Date de création',
      groups: ['ALL'],
      top: false,
      column: 3
    }),
    new FormField<string>({
      controlType: "textbox",
      key: 'user',
      type: 'text',
      label: 'Créé par',
      groups: ['ALL'],
      top: false,
      column: 3
    }),
    new FormField<string>({
      controlType: "dropdown",
      key: 'count',
      label: 'Nombre',
      options: this.countRow,
      groups: ['ALL'],
      top: false,
      column: 3
    }),
  ];

  user: any

  widget: any
  list: any[] = []
  pars: any[] = []

  event = {
    uuid: null,
    type: 'PLAINTE',
    categorie: null,
    name: null,
    autre: null,
    label: null,
    etat: null,
    dateD: null,
    dateF: null,
    designation: null,
    libelle: null,
    code: null,
    ordre: "ASC",
    count: null,
    user: null
  }

  constructor(
    public router: Router,
    // public globals: ThemeOptions,
    private parService: ParService,
    private filterService: FilterService,
    private plainteService: PlainteService,
    private categrorieService: CategoriePlainteService,
    private caracteristiqueService: CaracteristiquePlainteService
  ) {
    // this.user = JSON.parse(localStorage.getItem('sgd_token')) ? JSON.parse(localStorage.getItem('sgd_token')) : null;
    // this.categrorieService.getList().subscribe(res => {
    //   let cateRow = res;
    //   for (const key in cateRow) {
    //     this.categorieRow.push({
    //       key: cateRow[key].id,
    //       value: cateRow[key].libelle
    //     });
    //   }
    // }, error => { });
    // this.caracteristiqueService.getList().subscribe(data => {
    //   let cateRow = data;
    //   for (const key in cateRow) {
    //     this.carcteristiqueRow.push({
    //       key: cateRow[key].id,
    //       value: cateRow[key].libelle
    //     });
    //   }
    // });
    // this.parService.getList().subscribe((res: any) => {
    //   let parR = res.data;
    //   for (const key in parR) {
    //     this.parRow.push({
    //       key: parR[key].id,
    //       value: parR[key].libelle
    //     });
    //   }
    // });
  }

  ngOnInit() {
    this.onFilter(this.event);
  }

  onFilter($event) {
    this.filterService.type = this.type;
    this.filter = null;
    this.filterService.dashboard($event, 'plainte/plainte', null).subscribe(
      res => {
        this.filter = this.filterService.filter
        this.widget = res.widget
        this.list = res.list
        this.pars = res.pars
      }, err => { })
  }


  onChangeLoad($event) {
    this.type = $event
  }








}


