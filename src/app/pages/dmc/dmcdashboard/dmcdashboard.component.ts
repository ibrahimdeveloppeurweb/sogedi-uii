
import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Globals } from '@core/helpers/globals';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { FilterService } from '@core/services/other/filter.service';
import { MissionService } from '@core/services/rh/mission.service';
import { ChartType } from 'ng-apexcharts';


@Component({
  selector: 'app-dmcdashboard',
  templateUrl: './dmcdashboard.component.html',
  styleUrl: './dmcdashboard.component.scss'
})
export class DmcdashboardComponent  implements OnInit {

 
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

  option = {
    startVal: 0,
    useEasing: true,
    duration: 2,
    decimalPlaces: 0,
  };

  m1 = 0;
  m2 = 0;

  projetRetard: any
  projetBon: any

 
  userSession = Globals.user;

  isLoading: boolean = false;
  filterCollapsed: boolean = false;


  type : any;
  annees = [];
  anneeRow = [];
  currentYear: number;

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


  constructor(
    private filterService: FilterService,
    private missionService: MissionService,
    private formBuilder: FormBuilder,
    private tokenService: TokenStorageService,
    
     
  ) {
    this.currentUser = this.tokenService.getDataToken();;
    this.initFilterForm();
    this.onFilter()
    
    

  }

  ngOnInit(): void {
    this.getBreadCrumbItems(this.currentType);
    this.getYear()
   
  }

  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ['OFFRE'],
      code: [null],
      name: [null],
      exercice:[new Date().getFullYear()],
      categorie: [null],
      label: [null],
      uuid: [null],
      autre: [null],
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
    let title = 'DCPM';


    

    this.breadCrumbItems = [
      { label: 'Tableau de bord', active: true },
      { label: title, active: true }
    ];
  }


   onFilter() {
    const $event = this.filterForm.getRawValue();
    this.filter = null
    this.datas = []
    this.filterService.dashboard($event, 'dmc', null).subscribe(
      (res) => {
        this.filter = this.filterService.filter;
        this.datas = res;
        this.widget = res.widget
       // this.widget.marche.AvecAF.value = 23;
        this.projetRetard = res.listings.retards
        this.projetBon = res.listings.avancements
        console.log(this.projetBon)
        this.m1 = res.listings.mtnR[0]
        this.m2 = res.listings.mtnA[0]
        // return this.datas;
      },
      err => { }
    );
 
  }


   handleSelectionChange(event: any) {
  
  }

    getYear(){
    const startYear = 2000;
    const currentYear = 2090;
    const currentYearValue = new Date().getFullYear();

    for (let year = startYear; year <= currentYear; year++) {
      this.anneeRow.push(year);
      if (year === currentYearValue) {
        this.currentYear = year;
      }
    }

    for (const key in this.anneeRow) {
      this.annees.push({
        label: "Année d'exercice de " + this.anneeRow[key],
        value: this.anneeRow[key]
      });
    }
     
  }

 
    onResetFilterForm() {
    this.filterForm.reset();
  }
   get f() { return this.filterForm.controls; }

}




