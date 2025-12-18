
import {Component, Input, OnInit} from '@angular/core';
import {Contrat} from "@core/models/rh/contrat";


@Component({
  selector: 'app-drh',
  templateUrl: './drh.component.html',
  styleUrls: ['./drh.component.scss']
})
export class DrhComponent implements OnInit {
  @Input() isChild: boolean = false;

  currentUser: any;
  isLoading: boolean = false;
  breadCrumbItems!: Array<{}>;

  type: string = 'CONTRAT'
  contrats: Contrat[]

  constructor() { }

  ngOnInit() { }
}
