
import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Globals } from '@core/helpers/globals';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { FilterService } from '@core/services/other/filter.service';
import { MissionService } from '@core/services/rh/mission.service';
import { AnneeService } from '@core/services/setting/annee.service';
import { DirectionService } from '@core/services/setting/direction.service';


@Component({
  selector: 'app-dashbaord-mission',
  templateUrl: './dashbaord-mission.component.html',
  styleUrl: './dashbaord-mission.component.scss'
})
export class DashbaordMissionComponent  implements OnInit {

 
  currentType: string = "Tableau de bord";
  currentTitle: string = "Tableau de bord";
  
  currentUser: any;
  filterForm: FormGroup;
  breadCrumbItems!: Array<{}>;

  isTableView: boolean = false;
  isdeleteView: boolean = false;

  filter: any;
  datas: any;
  widget: any;
  listeProjets: any[] = [];
 @Input() dashboardG: boolean = true;
  projetRetard: any
  projetBon: any

 
  userSession = Globals.user;

  isLoading: boolean = false;
  filterCollapsed: boolean = false;


  type : any;
  annees = [];
  anneeRow = [];
  currentYear: number;
  analyticsChart!: any;

  public tableaux: any;
  public total: any;
  public pie: any;
  public directionC = []
  public monthRow = []
  public graph: any
  public prc: any
  public missionP = []
  public missionS = []
  public noteP = []
  public noteS = []
  public jourP = []
  public jourS = []

  public pieChartType = 'pie';
  public quantiteCarbData = []
  public montantCarbData = []
  public kiloMissionData = []
  public directionsColors: any[] = [];

  status7: any = {     
    chart: {
        type: 'radialBar',
        width: 170,        // ✅ augmenté
        height: 170,       // ✅ augmenté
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
 directionList = []
 anneeList = []

 




  constructor(
    private filterService: FilterService,
    private missionService: MissionService,
    private formBuilder: FormBuilder,
    private tokenService: TokenStorageService,
    private directionService: DirectionService,
    private anneeService: AnneeService
    
     
  ) {
    this.currentUser = this.tokenService.getDataToken();;
    this.initFilterForm();
    this.onFilter()
      this.getFilterData() 
  }

  ngOnInit(): void {
    this.getBreadCrumbItems(this.currentType);
  }

 getFilterData() {
    this.directionService.index(null).subscribe(data => {
      let direction = data;
      for (const key in direction) {
        this.directionList.push({
          key: direction[key].uuid,
          value: this.direction(direction[key].libelle)
        });
      }
    });
    this.anneeService.index().subscribe(data => {
      let annee = data;
      for (const key in annee) {        
        this.anneeList.push({
          key: annee[key].uuid,
          value: annee[key].libelle
        });
      }
    });
  }

  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ['GENERALE'],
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
      ordre: ["ASC"],
      count: [10]
    })
  }


  onChangeType($event) {
    const typeSelected = $event.target.value;
    this.currentType = typeSelected;
    this.getBreadCrumbItems(typeSelected);
  }



  getBreadCrumbItems(type) {
    let title = 'MISSION';

    this.breadCrumbItems = [
      { label: 'Tableau de bord', active: true },
      { label: title, active: true }
    ];
  }


   onFilter() {
    const $event = this.filterForm.getRawValue();
    this.filter = null
    this.datas = []
     this.filterService.dashboard($event, 'mission/mission', null).subscribe(
      res => {
        this.filter = this.filterService.filter;
        this.datas = res;
        this.tableaux = res.tableau
        this.total = res.total
        this.pie = res.pie
        this.quantiteCarbData = res.pie.carburant.qte
        this.montantCarbData = res.pie.carburant.montant
        this.kiloMissionData = res.pie.kilometrage
        this.monthRow = res.graph.mission.date
        this.graph = res.graph
        
        this.missionS = res.graph.mission.urg
        this.jourP = res.graph.mission.jourP
        this.jourS = res.graph.mission.jourS
        this.noteP = res.graph.mission.noteP
        this.noteS = res.graph.mission.noteS
        this.prc = res.prc
        this.directionC = res.pie.directionC;

        console.log(this.quantiteCarbData,this.montantCarbData,  res.pie?.direction);
        
        return this.datas;
      },
      err => { }
    );
 
  }
  direction(etat) {
    if (etat === 'DG') {
      return "Direction Générale"
    }else if(etat === 'ROUTES'){
      return "Direction des Routes"
    }else if(etat === 'DGA'){
      return "Direction Générale Adjointe"
    }else if(etat === 'OUVRAGES'){
      return "Direction des Ouvrages"
    }else if(etat === 'MARCHE'){
      return "Direction des Marchés et Contrats"
    }else if(etat === 'DAFC'){
      return "Direction Administrative, Financière et Comptable"
    }else if(etat === 'RESEAU'){
      return "Direction de la Gestion du Reseau et de la recherche"
    }else if(etat === 'ROUTES'){
      return "Direction des Routes"
    }else if(etat === 'JURIDIQUE'){
      return "Direction des Affaire Juridiques, des Moyens Généraux, et Systeme d'information"
    }else if(etat === 'CONSEIL'){
      return "Conseil d'Administration"
    }else if(etat === 'UNITE_COORDINATION'){
      return "Unité de coordination"
    }
    return etat;
  }

    onResetFilterForm() {
    this.filterForm.reset();
  }
   get f() { return this.filterForm.controls; }

}





