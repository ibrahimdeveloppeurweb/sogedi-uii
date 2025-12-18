import { Component, OnInit } from '@angular/core';
import { Inventaire } from '@core/models/moyens-generaux/inventaire';

@Component({
  selector: 'app-inventaire-list',
  templateUrl: './inventaire-list.component.html',
  styleUrl: './inventaire-list.component.scss'
})
export class InventaireListComponent implements OnInit {
  inventaires: Inventaire[] = [];

  constructor() {}

  ngOnInit(): void {
  }

  

}
