import { Component, OnInit } from '@angular/core';
import { environment } from '@env/environment';

@Component({
  selector: 'app-traffic-list',
  templateUrl: './traffic-list.component.html',
  styleUrls: ['./traffic-list.component.scss']
})
export class TrafficListComponent implements OnInit {
  titleIcon: string = 'pe-7s-note2';
  titleHeading = 'Gestion';
  titleDescription: string = 'Liste des gestion';
  env = environment.production;


  constructor() { }

  ngOnInit() {
  }

}
