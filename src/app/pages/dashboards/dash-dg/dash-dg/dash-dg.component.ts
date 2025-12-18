
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dash-dg',
  templateUrl: './dash-dg.component.html',
  styleUrl: './dash-dg.component.scss'
})
export class DashDgComponent implements OnInit {
 
  isLoading = false;
  title: string = 'DG';
  breadCrumbItems: Array<{ label: string; active: boolean }> = [];
 tab: string =  'PROJET';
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


