import { Component, OnInit } from '@angular/core';
// import { Globals } from '@appRoot/theme/shared/utils/globals';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  
  // dtOptions = Globals.dataTable;
  missions = [
    {code: 'AG-0676-20221018083', demandeur: 'demandeur 1', type: 'PLANIFIE', motif: 'Verification du personnel', transport: 'Véhicule de service', dateDep: '7 décembre 2020', dateRet: '10 décembre 2020'},
    {code: 'AG-0676-20221018083', demandeur: 'demandeur 2', type: 'NON PLANIFIE', motif: 'Verification du personnel', transport: 'Véhicule de service', dateDep: '7 décembre 2020', dateRet: '10 décembre 2020'},
    {code: 'AG-0676-20221018083', demandeur: 'demandeur 3', type: 'PLANIFIE', motif: 'Verification du personnel', transport: 'Véhicule de service', dateDep: '7 décembre 2020', dateRet: '10 décembre 2020'},
    {code: 'AG-0676-20221018083', demandeur: 'demandeur 4', type: 'NON PLANIFIE', motif: 'Verification du personnel', transport: 'Véhicule de service', dateDep: '7 décembre 2020', dateRet: '10 décembre 2020'},
    {code: 'AG-0676-20221018083', demandeur: 'demandeur 5', type: 'PLANIFIE', motif: 'Verification du personnel', transport: 'Véhicule de service', dateDep: '7 décembre 2020', dateRet: '10 décembre 2020'},
    {code: 'AG-0676-20221018083', demandeur: 'demandeur 6', type: 'NON PLANIFIE', motif: 'Verification du personnel', transport: 'Véhicule de service', dateDep: '7 décembre 2020', dateRet: '10 décembre 2020'},
    {code: 'AG-0676-20221018083', demandeur: 'demandeur 7', type: 'PLANIFIE', motif: 'Verification du personnel', transport: 'Véhicule de service', dateDep: '7 décembre 2020', dateRet: '10 décembre 2020'},
    {code: 'AG-0676-20221018083', demandeur: 'demandeur 8', type: 'NON PLANIFIE', motif: 'Verification du personnel', transport: 'Véhicule de service', dateDep: '7 décembre 2020', dateRet: '10 décembre 2020'}
  ]

  constructor() { }

  ngOnInit(): void {
  }

}
