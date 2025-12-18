import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dash-directeur',
  templateUrl: './dash-directeur.component.html',
  styleUrl: './dash-directeur.component.scss'
})
export class DashDirecteurComponent implements OnInit  {
  tab: string =  'PROJET';

  isLoading = false;
  title: string = 'Directeur';
  breadCrumbItems: Array<{ label: string; active: boolean }> = [];
  constructor(
   
  ) {}

  ngOnInit(): void {
    this.onChangeTab(this.tab)
  this.getBreadCrumbItems();
  }
  
  getBreadCrumbItems(): void {
    this.breadCrumbItems = [
      { label: 'Tableau de bord', active: false },
      { label: this.title, active: true },
    ];
  }

  onChangeTab(value) {
    this.tab = value
    console.log('value', value, 'tab', this.tab)
  }
}
