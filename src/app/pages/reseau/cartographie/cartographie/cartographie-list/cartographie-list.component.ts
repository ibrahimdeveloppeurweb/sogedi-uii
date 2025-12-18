import { Component, OnInit } from '@angular/core';
import { environment } from '@env/environment';

@Component({
  selector: 'app-cartographie-list',
  templateUrl: './cartographie-list.component.html',
  styleUrls: ['./cartographie-list.component.scss']
})
export class CartographieListComponent implements OnInit {
  titleIcon: string = 'pe-7s-map';
  titleHeading = 'Cartographie';
  titleDescription: string = 'Liste Cartographie';
  env = environment.production;

  constructor() { }

  ngOnInit() {
  }

}
