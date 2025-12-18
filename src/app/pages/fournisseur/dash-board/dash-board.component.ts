import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-dash-board',
  templateUrl: './dash-board.component.html',
  styleUrls: ['./dash-board.component.scss']
})
export class DashBoardComponent implements OnInit {
  graph: any;
  widget: any;
  listing: any;
  @Input() data: any;

  constructor() {
  }

  ngOnInit() {
    this.graph = this.data.graph;
    this.widget = this.data.widget;
    this.listing = this.data.listing;
  }

}
