import { ToastrService } from 'ngx-toastr';
import { Component, Input, OnInit } from '@angular/core';
import { FilterService } from '@core/services/other/filter.service';
import { FormBuilder, FormGroup } from '@angular/forms';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { truncated } from '@core/helpers/functions';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-dash-general',
  templateUrl: './dash-general.component.html',
  styleUrls: ['./dash-general.component.scss']
})
export class DashGeneralComponent implements OnInit {
  prcAcheve = 0;
  prcEncours = 0;
  prcAttente = 0;
  prcSuspendu = 0;
  pieStatusVal1 = 0;
  pieStatusVal2 = 0;
  pieRetardVal1 = 0;
  pieRetardVal2 = 0;
  pieDecompteVal1 = 0;
  pieDecompteVal2 = 0;
  pie: any;
  user: any;
  agent: any;
  widget: any;
  filter: any;
  rawData: any;
  listing: any;
  categories: any;
  datas: any[] = [];
  @Input() dashboardG: boolean = true;
  isLoading: boolean = false;
  filterCollapsed: boolean = false;
  currentType: string = "Tableau de bord";
  currentTitle: string = "Tableau de bord";
  currentUser: any;
  filterForm: FormGroup;
  breadCrumbItems!: Array<{}>;
  currency = GlobalComponent.currency;
 tauxWidgets: any[] = [];
truncated = truncated;
 option = {
    startVal: 0,
    useEasing: true,
    duration: 2,
    decimalPlaces: 0,
  };
  status7: any = {
      series: [70],       
      chart: {
          type: 'radialBar',
          width: 70,        // ✅ augmenté
          height: 70,       // ✅ augmenté
          sparkline: {
              enabled: true  // tu peux désactiver si besoin
          }
      },
      plotOptions: {
          radialBar: {
              hollow: {
                  margin: 0,
                  size: '70%', // ✅ plus large pour l'anneau
              },
              track: {
                  margin: 1
              },
              dataLabels: {
                  show: true,
                  name: {
                      show: false, // masquer le nom
                  },
                  value: {
                      show: true,
                      fontSize: '14px', // ✅ plus grand pour être lisible
                      fontWeight: 600,
                      color: '#111',
                      offsetY: 0,       // ✅ centré verticalement
                      formatter: function (val: string) {
                          return val + '%'; // ex: 70%
                      }
                  }
              }
          }
      },
      colors: ["#25a0e2"]
};
  typeRow = [
    { label: "TYPE PROJET", value: "TYPE_PROJET" },
    { label: "ETAT PROJET", value: "ETAT_PROJET" }
  ];
  filtreRow = [
    { key: "MA DTZ", value: "DTZ" },
    { key: "AGEROUTE", value: "AGEROUTE" }
  ];
  typeProjetRow = [
    { value: "Réhabilitation route en terre", key: "REHABILITATION_TERRE" },
    { value: "Réhabilitation route revêtue", key: "REHABILITATION_REVERTU" },
    { value: "Infrastructures socio-culturelles", key: "SOCIO_CULTURELLE" },
    { value: "Programme d'Entretien Routier", key: "ENTRETIEN" },
    { value: "Travaux de point à temps", key: "POINT_TEMPS" },
    { value: "Travaux de reprofilage léger", key: "REPROFILAGE_LEGER" },
    { value: "Travaux de reprofilage lourd", key: "REPROFILAGE_LOURD" },
    { value: "Travaux d'ouvrage d'Art", key: "ART" },
    // { value: "Travaux d'urgence", key: "URGENCE" },
    { value: "Travaux neufs", key: "NEUF" },
    { value: "Travaux de bitumage", key: "BITUMAGE" },
    { value: "Travaux neufs + voiries", key: "NEUF_VOIRIE" },
    { value: "Travaux de renforcement", key: "RENFORCEMENT" },
    { value: "Renforcement + Voiries", key: "RENFORCEMENT_VOIRIE" },
    { value: "Voirie urbaine", key: "VOIRIE" },
    { value: "Aménagement paysagé", key: "AMENAGEMENT" },
    { value: "Autres projets", key: "AUTRE" },
  ];
  autreProjetRow = [
    { key: "AGEROUTE", value: "TOUS AGEROUTE" },
    { key: "DTZ", value: "MA DTZ" }
  ];
  etatRow = [
    { key: "TOUS", value: "TOUS" },
    { key: "EN COURS", value: "EN COURS" },
    { key: "ACHEVÉS", value: "ACHEVES" },
    { key: "A VENIR", value: "A VENIR" },
    { key: "SUSPENDU", value: "SUSPENDU" }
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
    count: 10,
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
    autre_projet: null,
    type_projet: null,
    ordre: "ASC",
    type: "CHEF_PROJET",
    uuid: null
  }
  public colors: any[] = [
    {backgroundColor: ['#3d44b1', '#f4772d']}
  ];
  public rapportColors: any[] = [
    {backgroundColor: ['#3d44b1', '#f4772d', '#cccccc']}
  ];
  public pieChartProjet = {
    type: 'pie',
    colors: this.colors,
    statusProjet: {
      datas: [1238876, 2232344],
      labels: ['Travaux neuf', 'Travaux renforcement'],
      values: [665, 987],
    },
    projetRetard: {
      datas: [4345200, 3231444],
      labels: ['Travaux neuf', 'Travaux renforcement'],
      values: [12, 987],
    },
    decompte: {
      datas: [6654388, 231111],
      labels: ['Décomptes émis', 'Décomptes payés'],
      values: [12, 987],
    }
  };
  public pieChartRapport = {
    type: 'pie',
    colors: this.rapportColors,
    hebdomadaire: {
      datas: [12, 33, 23],
      labels: ['Validés', 'En attente de validation', 'Rejetés'],
      total: 68,
    },
    mensuel: {
      datas: [12, 6, 4],
      labels: ['Validés', 'En attente de validation', 'Rejetés'],
      total: 22,
    },
  };
  public chart = {
    projet: {
      tauxEP : {
        percent: 56,
        label: "Taux d'exécution physique",
      },
      tauxEF : {
        percent: 89,
        label: "Taux d'exécution financier",
      },
      vitesseE : {
        percent: 59,
        label: "Vitesse d'exécution",
      },
      tauxCD : {
        percent: 63,
        label: "Taux de consommation de délai",
      },
    },
    rapport: {
      categories: ['Brouillon', 'Achevés', 'Validés', 'En attente de validation', 'Rejeter'],
      datas: [33, 54, 55, 98, 12],

      tauxEF : {
        percent: 89,
        label: "Taux d'exécution financier",
      },
      vitesseE : {
        percent: 59,
        label: "Vitesse d'exécution",
      },
      tauxCD : {
        percent: 63,
        label: "Taux de consommation de délai",
      },
    },
  };
  pieChart = {
    type: 'pie',
    colors: this.colors,
    statusProjet: {
      datas: [1238876, 2232344],
      labels: ['Travaux neuf', 'Travaux renforcement'],
      values: [665, 987],
    },
    projetRetard: {
      datas: [4345200, 3231444],
      labels: ['Travaux neuf', 'Travaux renforcement'],
      values: [12, 987],
    },
    decompte: {
      datas: [6654388, 231111],
      labels: ['Décomptes émis', 'Décomptes payés'],
      values: [12, 987],
    },

    // IMPACT SOCIAL
    emploisD: {
      datas: [12, 44],
      labels: ['Masculin', 'Feminin'],
    },
    emploisI: {
      datas: [32, 22],
      labels: ['Masculin', 'Feminin'],
    },
  };

  constructor(
    private toastr: ToastrService,
    private filterService: FilterService,
    private formBuilder: FormBuilder,
    private tokenService: TokenStorageService
  ) {
    this.user = this.tokenService.getDataToken();;
    this.agent = this.user.agent ? this.user.agent : null;
    this.initFilterForm();
    this.onFilter()
  }

  ngOnInit() {
  }

  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ['TYPE_PROJET'],
      code: [null],
      name: [null],
      autre:[null],
      categorie: [null],
      label: [null],
      uuid: [null],
      designation: [null],
      libelle: [null],
      etat: [null], 
      dateD: [null],
      dateF: [null],
      max: [null],
      min: [null],
      create: [null],
      autre_projet:  [null],
      type_projet:  [null],
      ordre: ["ASC"],
      count: ["10"]
    })
  }


   onFilter() {
    const $event = this.filterForm.getRawValue();
    this.filter = null
    this.datas = []
    this.filterService.dashboard($event, 'projet/chef', this.agent).subscribe(
      res => {
        this.filter = this.filterService.filter;
        this.datas = res;
        this.pie = res.pie;
        this.widget = res.widget;
        this.listing = res.listing;
        this.categories = res.listing.categories;
        this.getDashbordDatas(this.widget)
        this.pieChartProjet.statusProjet.datas = this.pie.status.datas;
        this.pieChartProjet.statusProjet.values = this.pie.status.value;

        this.pieChartProjet.projetRetard.datas = this.pie.retard.datas;
        this.pieChartProjet.projetRetard.values = this.pie.retard.value;

        this.pieChartProjet.decompte.datas = this.pie.decompte.datas;
        this.pieChartProjet.decompte.values = this.pie.decompte.value;

        this.pieChartRapport.hebdomadaire.datas = this.pie.rapport.datas;
        //this.pieChartRapport.hebdomadaire.total = this.pie.decompte.values;

        this.pieChartRapport.mensuel.datas = this.pie.rapport.datas;
        //this.pieChartRapport.mensuel.total = this.pie.rapport.values;

        //Tauxo
        this.chart.projet.tauxEP.percent = this.widget.tauxP;
        this.chart.projet.tauxEF.percent = this.widget.tauxF;
        this.chart.projet.tauxCD.percent = this.widget.tauxCD;

        //Vitesse
        this.chart.projet.vitesseE.percent = this.widget.vitesseE;

        // Pourcentage
        this.prcAcheve = this.widget.acheve.prc.toFixed(0);
        this.prcEncours = this.widget.encours.prc.toFixed(0);
        this.prcAttente = this.widget.attente.prc.toFixed(0);
        this.prcSuspendu = this.widget.suspendu.prc.toFixed(0);

        this.pieStatusVal1 = this.pie.status.datas[0].toLocaleString();
        this.pieStatusVal2 = this.pie.status.datas[1].toLocaleString();
        this.pieRetardVal1 =  this.pie.retard.datas[0].toLocaleString();
        this.pieRetardVal2 =  this.pie.retard.datas[1].toLocaleString();
        this.pieDecompteVal1 =  this.pie.decompte.datas[0].toLocaleString();
        this.pieDecompteVal2 =  this.pie.decompte.datas[1].toLocaleString();

        // return this.datas;
      },
      err => { }
    );
 
  }

    getDashbordDatas(projet) {
      // Taux d'execution
      this.tauxWidgets = [
        {
          id: 'tauxPReel',
          title: "Taux d'exécution physique",
          value: projet?.tauxP ?? 0,
          description: "Le taux est calculé en faisant la moyenne pondérée des taux du dernier constat validé ou du dernier rapport hebdomadaire. Si le constat est plus récent que le rapport, le taux du constat est utilisé plutôt que celui du rapport."
        },
        {
          id: 'tauxFReel',
          title: "Taux d'exécution financier",
          value: projet?.tauxF ?? 0,
        },
        {
          id: 'tauxVE',
          title: "Vitesse d'exécution",
          value: projet?.vitesseE ?? 0,
        },
        {
          id: 'tauxCD',
          title: "Taux de consommation de délai",
          value: projet?.tauxCD ?? 0,
        }
      ];
    
    }
    onWidgetClick(widgetId:string) {
    console.log("widgetId => ", widgetId)
  }

  getChartDynamiqColor(value) {
    let color = '#7a7b97'
    // return '#179faa'
    if(value >= 0 && value <= 24) {
      color = '#f83245'
    } else if(value >= 25 && value <= 49) {
      color = '#f4772e'
    } else if(value >= 50 && value <= 64) {
      color = '#179faa'
    } else if(value >= 65 && value <= 99) {
      color = '#4191ff'
    } else if(value === 100) {
      color = '#2dcb73'
    }

    return color;
  }

   onResetFilterForm() {
    this.filterForm.reset();
  }

  onChangeLoad(view: boolean, type: string): void {}
}
