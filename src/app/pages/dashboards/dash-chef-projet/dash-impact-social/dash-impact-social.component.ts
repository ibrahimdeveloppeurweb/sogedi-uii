import { Component, OnInit, ViewChild } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FormBuilder, FormGroup } from '@angular/forms';
import { DxDataGridComponent } from 'devextreme-angular';
import { ProjetService } from '@core/services/projet/projet.service';
import { FilterService } from '@core/services/other/filter.service';

@Component({
  selector: 'app-dash-impact-social',
  templateUrl: './dash-impact-social.component.html',
  styleUrls: ['./dash-impact-social.component.scss']
})
export class DashImpactSocialComponent implements OnInit {
  user: any;
  agent: any;
  filter: any;
  widget: any;
  agentId: any;
  pie: any = {};
  filterData: any;
  showAlert = true;
  dtz: any[] = [];
  datas: any[] = [];
  unites: any[] = [];
  projets: any[] = [];
  regions: any[] = [];
  bailleurs: any[] = [];
  categories: any[] = [];
  programmes: any[] = [];
  departements: any[] = [];
  formuleCateH = "(nombre d'homme x 100) / (nombre d'homme + nombre de femme)";
  formuleCateF = "(nombre de femme x 100) / (nombre d'homme + nombre de femme)";

  typeRow = [
    { label: "TOUT", value: "TOUT" },
  ];
  natureRow = [
    { key: "REHABILITATION_TERRE"  , value: "RÉHABILITATION ROUTE EN TERRE" },
    { key: "REHABILITATION_REVERTU", value: "REHABILITATION ROUTE REVÊTUE" },
    { key: "SOCIO_CULTURELLE"      , value: "INFRASTRUCTURE SOCIO-CULTURELLE" },
    { key: "ENTRETIEN"             , value: "PROGRAMME D'ENTRETIENT ROUTIER" },
    { key: "POINT_TEMPS"           , value: "TRAVAUX DE POINT A TEMPS" },
    { key: "REPROFILAGE_LEGER"     , value: "TRAVAUX DE REPROFILAGE LEGER" },
    { key: "REPROFILAGE_LOURD"     , value: "TRAVAUX DE REPROFILAGE LOURD" },
    { key: "ART"                   , value: "TRAVAUX D'OUVRAGE D'ART" },
    { key: "NEUF"                  , value: "TRAVAUX NEUFS" },
    { key: "BITUMAGE"              , value: "TRAVAUX DE BITUMAGE" },
    { key: "NEUF_VOIRIE"           , value: "TRAVAUX NEUFS + VOIRIES" },
    { key: "RENFORCEMENT"          , value: "TRAVAUX DE RENFORCEMENT" },
    { key: "RENFORCEMENT_VOIRIE"   , value: "RENFORCEMENT + VOIRIES" },
    { key: "VOIRIE"                , value: "VOIRIE URBAINE" },
    { key: "AMENAGEMENT"           , value: "AMÉNAGEMENT PAYSAGÉ" },
    { key: "AUTRE"                 , value: "AUTRES PROJET" },
  ];
  etatRow = [
    { key: "ATTENTE" , value: "ATTENTE" },
    { key: "EN COURS", value: "EN COURS" },
    { key: "TERMINE" , value: "ACHEVÉ" }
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

  event = {
    categorie: null,
    code: null,
    count: 30,
    create: null,
    dateD: null,
    dateF: null,
    etat: null,
    max: null,
    min: null,
    name: null,
    label: null,
    libelle: null,
    autre: null,
    ordre: "ASC",
    type: "TOUT",
    uuid: null
  }
  @ViewChild(DxDataGridComponent, { static: false }) dataGrid: DxDataGridComponent;

  toJeuneFeEt = 0;
  toJeuneHoEt = 0;
  toJeuneEt = 0;
  toJeuneGeneralEt = 0;

  toJeuneFeIv = 0;
  toJeuneHoIv = 0;
  toJeuneIv = 0;
  toJeuneGeneralIv = 0;

  toVieuxFeEt = 0;
  toVieuxHoEt = 0;
  toVieuxEt = 0;
  toVieuxGeneralEt = 0;

  toVieuxFeIv = 0;
  toVieuxHoIv = 0;
  toVieuxIv = 0;
  toVieuxGeneralIv = 0;

  toEmploisFeEt = 0;
  toEmploisHoEt = 0;
  toEmploisEt = 0;
  toEmploisGeneralEt = 0;

  toEmploisFeIv = 0;
  toEmploisHoIv = 0;
  toEmploisIv = 0;
  toEmploisGeneralIv = 0;

  colors: any[] = [
    {backgroundColor: ['#3d44b1', '#f4772d']}
  ];
  pieChart = {
    type: 'pie',
    colors: this.colors,
    ages: {datas: [4, 4], labels: ['Employés de (17 - 40 ans)', 'Employés de plus de 40 ans']},
    emploisD: {datas: [4, 4], labels: ['MASCULIN', 'FEMININ']},
    nationalite: {datas: [4, 4], labels: ['MASCULIN', 'FEMININ']},
    emploisI: {datas: [4, 4], labels: ['NATIONAUX', 'NON NATIONAUX']},
  };

  constructor(
    private modalService: NgbModal,
    private projetService: ProjetService,
    private filterService: FilterService,
  ) {
    this.getFilterData();
  }
  ngOnInit() {
    this.onFilter(this.event)
  }

  getFilterData() {
    this.user = JSON.parse(localStorage.getItem('token-agr-data'));
    this.agentId = this.user.agent ? this.user.agent : null;

    this.projetService.getFilterData().subscribe(data => {      
      this.filterData = data;
      for (const key in this.filterData.programmes) {
        this.programmes.push({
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

  onFilter($event) {
    this.filter = null;
    this.datas = []
    this.filterService.dashboard($event, 'projet/chef', this.agentId).subscribe(
      res => {
        this.filter = this.filterService.filter;
        this.datas = res;
        this.pie = res.pie;
        this.widget = res.widget;
        this.projets = res.listing.projets;
        this.categories = res.listing.categories;

        let toJeuneHoEt = 0;
        let toJeuneFeEt = 0;
        let toJeuneEt = 0;
        let toJeuneHoIv = 0;
        let toJeuneFeIv = 0;
        let toJeuneIv = 0;
        let toVieuxHoEt = 0;
        let toVieuxFeEt = 0;
        let toVieuxEt = 0;
        let toVieuxHoIv = 0;
        let toVieuxFeIv = 0;
        let toVieuxIv = 0;
        let toEmploisHoEt = 0;
        let toEmploisFeEt = 0;
        let toEmploisEt = 0;
        let toEmploisHoIv = 0;
        let toEmploisFeIv = 0;
        let toEmploisIv = 0;

        this.projets.forEach(item => {
          toJeuneHoEt += item.jeuneHoEt;
          toJeuneFeEt += item.jeuneFeEt;
          toJeuneEt += item.jeuneToEt; 
          toJeuneHoIv += item.jeuneHoIv;
          toJeuneFeIv += item.jeuneFeIv;
          toJeuneIv += item.jeuneToIv;
          toVieuxHoEt += item.vieuxHoEt;
          toVieuxFeEt += item.vieuxFeEt;
          toVieuxEt += item.vieuxToEt;
          toVieuxHoIv += item.vieuxHoIv;
          toVieuxFeIv += item.vieuxFeIv;
          toVieuxIv += item.vieuxToIv;
          toEmploisHoEt += item.hoEt;
          toEmploisFeEt += item.feEt;
          toEmploisEt += item.toEt;
          toEmploisHoIv += item.hoIv;
          toEmploisFeIv += item.feIv;
          toEmploisIv += item.toIv;
          
          this.toJeuneHoIv = item.jeuneHoEt ? toJeuneHoIv : 0
          this.toJeuneFeEt = item.jeuneFeEt ? toJeuneFeEt : 0
          this.toJeuneEt = item.jeuneToEt ? toJeuneEt : 0
          this.toJeuneHoEt = item.jeuneHoIv ? toJeuneHoEt : 0
          this.toJeuneFeIv = item.jeuneFeIv ? toJeuneFeIv : 0
          this.toJeuneIv = item.jeuneToIv ? toJeuneIv : 0
          this.toVieuxHoEt = item.vieuxHoEt ? toVieuxHoEt : 0
          this.toVieuxFeEt = item.vieuxFeEt ? toVieuxFeEt : 0
          this.toVieuxEt = item.vieuxToEt ? toVieuxEt : 0
          this.toVieuxHoIv = item.vieuxHoIv ? toVieuxHoIv : 0
          this.toVieuxFeIv = item.vieuxFeIv ? toVieuxFeIv : 0
          this.toVieuxIv = item.vieuxToIv ? toVieuxIv : 0
          this.toEmploisHoEt = item.hoEt ? toEmploisHoEt : 0
          this.toEmploisFeEt = item.feEt ? toEmploisFeEt : 0
          this.toEmploisEt = item.toEt ? toEmploisEt : 0
          this.toEmploisHoIv = item.hoIv ? toEmploisHoIv : 0
          this.toEmploisFeIv = item.feIv ? toEmploisFeIv : 0
          this.toEmploisIv = item.toIv ? toEmploisIv : 0
        })


        this.toJeuneGeneralEt = this.toJeuneHoEt + this.toJeuneFeEt + this.toJeuneEt;
        this.toJeuneGeneralIv = this.toJeuneHoIv + this.toJeuneFeIv + this.toJeuneIv;
        this.toVieuxGeneralEt = this.toVieuxHoEt + this.toVieuxFeEt + this.toVieuxEt;
        this.toVieuxGeneralIv = this.toVieuxHoIv + this.toVieuxFeIv + this.toVieuxIv;
        this.toEmploisGeneralEt = this.toEmploisHoEt + this.toEmploisFeEt + this.toEmploisEt;
        this.toEmploisGeneralIv = this.toEmploisHoIv + this.toEmploisFeIv + this.toEmploisIv;
        return this.datas;
        
      },
      err => { }
    );
  }
  onChangeLoad(view: boolean, type: string): void {}

  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      windowClass: style,
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => { }, (reason) => { });
  }

}
