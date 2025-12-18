import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dash-chef-projet',
  templateUrl: './dash-chef-projet.component.html',
  styleUrls: ['./dash-chef-projet.component.scss']
})
export class DashChefProjetComponent implements OnInit {

  tab: string =  'GENERAL';
  isLoading = false;
  title: string = 'Chef de projet';
  breadCrumbItems: Array<{ label: string; active: boolean }> = [];

  constructor() {}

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
