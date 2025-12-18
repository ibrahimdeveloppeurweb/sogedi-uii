
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Globals } from '@core/helpers/globals';
import { FilterService } from '@core/services/other/filter.service';
import { MissionService } from '@core/services/rh/mission.service';
import { GlobalComponent } from 'src/app/global-component';


@Component({
  selector: 'app-rapport',
  templateUrl: './rapport.component.html',
  styleUrl: './rapport.component.scss'
})
export class RapportComponent  implements OnInit {

 
  currentType: string = "Rapport";
  currentTitle: string = "Rapports ";
  
  currentUser: any;
  filterForm: FormGroup;
  breadCrumbItems!: Array<{}>;

  isTableView: boolean = false;
  isdeleteView: boolean = false;

  filter: any;
  datas: any;
  widget: any;
  listeProjets: any[] = [];

  typeRow = [
    { label: 'Liste des missions executer', value: 'VALIDE' },
    { label: 'Coût globale de mission (Perdiem + Carburant)', value: 'COUT_G' },
    { label: 'Coût Perdiem de mission', value: 'COUT_P' },
    { label: 'linéaire parcouru et le montant de carburant', value: 'COUT_C' },
    { label: "taux de realisation des mission (Nombre)", value: 'TAUX_N'},
    { label: "taux de realisation des mission (Coût)", value: 'TAUX_C'}
  ];
 
  userSession = Globals.user;

  isLoading: boolean = false;
  filterCollapsed: boolean = false;

  selectedRowKeys: any[] = [];
  selectedRowsData: any[] = [];
  rapportMensuelColumns: any[];

  type : any;
  directionSelected: any;
  serviceSelected: any;
  departementSelected: any;
  id: any;
  isEditMode: boolean = false;
  annees = [];
  anneeRow = [];
  currentYear: number;
  theming=GlobalComponent.theming;


  constructor(
    private filterService: FilterService,
    private missionService: MissionService,
    private formBuilder: FormBuilder
     
  ) {
    this.initFilterForm();
    this.onFilter()
    
    

  }

  ngOnInit(): void {
    this.getBreadCrumbItems(this.currentType);
    this.getYear()
   
  }

  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ['COUT_G'],
      code: [null],
      name: [null],
      categorie: ["DIRECTION"],
      label: [null],
      exercice:[new Date().getFullYear()],
      autre: [null],
      designation: [null],
      libelle: [null],
      etat: [null], 
      dateD: [null],
      dateF: [null],
      user: [null],
      count: [10],
    })
  }


  onChangeType($event) {
    const typeSelected = $event.target.value;
    this.currentType = typeSelected;
    this.getBreadCrumbItems(typeSelected);
  }



  getBreadCrumbItems(type) {
    let title = 'Missions';


    

    this.breadCrumbItems = [
      { label: 'Rapport', active: true },
      { label: title, active: true }
    ];
  }


   onFilter() {
    const $event = this.filterForm.getRawValue();
    this.filter = null
    this.datas = []
    this.filterService.search($event, 'rapport/mission', null).subscribe((res: any) => {
        this.filter = this.filterService.filter
          this.datas = res.data;
          this.rapportMensuelColumns = res.mois;
          return this.datas;
      }, err => { }
    )
 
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


