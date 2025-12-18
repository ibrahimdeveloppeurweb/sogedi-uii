import { Component, Input, OnInit } from '@angular/core';
// import { Globals } from '@core/theme/shared/utils/globals';

@Component({
  selector: 'app-fichier-list',
  templateUrl: './fichier-list.component.html',
  styleUrls: ['./fichier-list.component.scss']
})
export class FichierListComponent implements OnInit {


  @Input() fichiers: any[] = [];
  @Input() action: boolean = true;
  // userSession = Globals.user
  dtOptions: any = {};
  filter: any;

  constructor() {
  }

  ngOnInit(): void {
  }

}
