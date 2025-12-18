import { Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ThemeOptions } from '@appRoot/theme-options';
import { FilterService } from '@appRoot/service/filter.service';
import { FormField } from '@appRoot/theme/shared/components/search/search.component';
import { ProjetService } from '@appRoot/service/projet/projet.service';
import { Color } from 'ng2-charts';
import { SuiviEvaluationService } from '@appRoot/service/projet/suivi-evaluation.service';

@Component({
  selector: 'app-etat',
  templateUrl: './etat.component.html',
  styleUrls: ['./etat.component.scss']
})
export class EtatComponent implements OnInit {
  filter: any;
  filterData: any;
  dtz = [];
  datas:any
  unites = [];
  regions = [];
  bailleurs = [];
  departements = [];
  searchProgrammes = [];
  type: string = 'PROJET';
  libelleProjet: string = 'Liste des 10 derniers projets'
  details: string = 'Resultats à la date du '
  showLegende:boolean = false;

  typeRow = [
    { label: 'PROJET', value: 'PROJET' },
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
  inputs: FormField<string>[] = [
    new FormField<string>({
      controlType: "textbox",
      key: 'name',
      type: 'text',
      label: 'Nom du projet',
      groups: ['PROJET'],
      column: 3,
      top: true
    }),
    new FormField<string>({
      controlType: "textbox",
      key: 'annee',
      type: 'month',
      label: 'Année',
      groups: ['ALL'],
      top: false,
      column: 3
    }),
    new FormField<string>({
      controlType: "dropdown",
      key: "region",
      label: "Region",
      top: true,
      multiple: true,
      options: this.regions,
      groups: ["PROJET"],
      column: 3
    }),

    new FormField<string>({
      controlType: "dropdown",
      key: "departement",
      label: "Département",
      multiple: true,
      options: this.departements,
      groups: ["PROJET"],
      top: false,
      column: 3
    }),
    new FormField<string>({
      controlType: "dropdown",
      key: "dtz",
      label: "Direction territoriale",
      top: false,
      multiple: true,
      options: this.dtz,
      groups: ["PROJET"],
      column: 3
    }),
    new FormField<string>({
      controlType: "dropdown",
      key: "unite",
      label: "Unité de cordination",
      top: false,
      options: this.unites,
      groups: ["PROJET"],
      column: 3
    }),
    new FormField<string>({
      controlType: "dropdown",
      key: "programme",
      label: "Programme",
      top: false,
      options: this.searchProgrammes,
      groups: ["PROJET"],
      column: 3
    }),

    new FormField<string>({
      controlType: "dropdown",
      key: "bailleur",
      label: "Bailleur",
      top: false,
      options: this.bailleurs,
      groups: ["PROJET"],
      column: 3
    }),
    new FormField<string>({
      controlType: "dropdown",
      key: 'nature',
      label: 'Nature',
      options: [
        { value: "Réhabilitation route en terre", key: "REHABILITATION_TERRE" },
        { value: "Réhabilitation route revêtue", key: "REHABILITATION_REVERTU" },
        { value: "Infrastructures socio-culturelles", key: "SOCIO_CULTURELLE" },
        { value: "Programme d'Entretien Routier", key: "ENTRETIEN" },
        { value: "Travaux de point à temps", key: "POINT_TEMPS" },
        { value: "Travaux de reprofilage léger", key: "REPROFILAGE_LEGER" },
        { value: "Travaux de reprofilage lourd", key: "REPROFILAGE_LOURD" },
        { value: "Travaux d'ouvrage d'Art", key: "ART" },
        { value: "Travaux neufs", key: "NEUF" },
        { value: "Travaux de bitumage", key: "BITUMAGE" },
        { value: "Travaux neufs + voiries", key: "NEUF_VOIRIE" },
        { value: "Travaux de renforcement", key: "RENFORCEMENT" },
        { value: "Renforcement + Voiries", key: "RENFORCEMENT_VOIRIE" },
        { value: "Voirie urbaine", key: "VOIRIE" },
        { value: "Aménagement paysagé", key: "AMENAGEMENT" },
        { value: "Autres projets", key: "AUTRE" },    
      ],
      groups: ['ALL'],
      top: false,
      column: 3
    }),
    new FormField<string>({
      controlType: "dropdown",
      key: 'etat',
      label: 'Etat',
      options: [
        { key: "ATTENTE", value: "ATTENTE" },
        { key: "EN COURS", value: "EN COURS" },
        { key: "TERMINE", value: "ACHEVÉ" },
        { key: "SUSPENDU", value: "SUSPENDU" },
      ],
      groups: ['ALL'],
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
      key: 'dateD',
      type: 'date',
      label: 'Date de début',
      groups: ['ALL'],
      top: false,
      column: 3
    }),
    new FormField<string>({
      controlType: "textbox",
      key: 'dateF',
      type: 'date',
      label: 'Date de fin',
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

  colors: Color[] = [
    {backgroundColor: ['#3d44b1', '#f4772d', '#4285f4']}
  ];
  pieChart = {
    type: 'pie',
    colors: this.colors,
    tep: {datas: [54, 66], labels: ['TEP attendu', 'TEP réalisé']},
    tcb: {datas: [54, 66], labels: ['TCB attendu', 'TCB réalisé']},
    decompte: {datas: [54, 66], labels: ['Décompte émis', 'Décompte réalisé']},
    lineaire: {datas: [54, 66], labels: ['Linéaire attendu', 'Linéaire réalisé']},
  };

  event = {
    annee: null,
    bailleur: null,
    count: "10",
    dateCreation: null,
    dateD: null,
    dateF: null,
    departement: null,
    dtz: null,
    etat: null,
    name: null,
    nature: null,
    programme: null,
    region: null,
    type: "SUIVI",
    unite: null
  }


  
  constructor(
    public router: Router,
    public globals: ThemeOptions,
    private modalService: NgbModal,
    private filterService: FilterService,
    private suiviService: SuiviEvaluationService,
    private projetService: ProjetService,
  ) { 
    this.getFilterData()
  }

  ngOnInit() {
    this.onFilter(this.event,'matricielle')
  }
  getFilterData() {
    this.projetService.getFilterData().subscribe(data => {      
      this.filterData = data;
      console.log('ddd',data)
      for (const key in this.filterData.programmes) {
        this.searchProgrammes.push({
          key: this.filterData.programmes[key].id,
          value: this.filterData.programmes[key].libelle
        });
      }
      for (const key in this.filterData.regions) {
        this.regions.push({
          key: this.filterData.regions[key].id,
          value: this.filterData.regions[key].libelle
        });
      }
      for (const key in this.filterData.dtz) {
        this.dtz.push({
          key: this.filterData.dtz[key].id,
          value: this.filterData.dtz[key].libelle
        });
      }
      for (const key in this.filterData.departements) {
        this.departements.push({
          key: this.filterData.departements[key].id,
          value: this.filterData.departements[key].libelle
        });
      }
      for (const key in this.filterData.unites) {
        this.unites.push({
          key: this.filterData.unites[key].id,
          value: this.filterData.unites[key].libelle
        });
      }
      for (const key in this.filterData.bailleurs) {
        this.bailleurs.push({
          key: this.filterData.bailleurs[key].id,
          value: this.filterData.bailleurs[key].nom
        });
      }
    });
  }

  onFilter($event?, type?) {
    let bloc = type
    console.log('type',$event)
    // this.filterData = data;
    this.filterService.type = this.type;
    this.filter = null;
    this.filter = this.filterService.filter
    if(bloc == 'portefeuille') {     
      this.filterService.search($event, 'projet', null).subscribe(
        res => {
          this.filter = this.filterService.filter
        }, err => { }
      )
    } {      
      this.filterService.search($event, 'suivi/evaluation', null).subscribe(
        res => {
          this.libelleProjet == 'Liste des projets'
          this.datas = res
          this.filter = this.filterService.filter          
        }, err => { })
    }
   
  }

  getData() {
    this.filterService.dashboard({}, "suvi/etat", null).subscribe(res => {
      console.log(res)
      this.datas = res
    });  
  }
  onChangeLoad($event) {
    this.type = $event
  }

  /**
   * Afficher ou cacher la légende
   */
  toggleLegende() {
    this.showLegende = !this.showLegende
  }

}
