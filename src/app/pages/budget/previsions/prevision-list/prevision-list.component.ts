import { Component, OnInit } from "@angular/core";
import { PrevisionService } from "@core/services/budget/prevision.service";
import { NgbActiveModal } from "@ng-bootstrap/ng-bootstrap";

@Component({
  selector: "app-prevision-list",
  templateUrl: "./prevision-list.component.html",
  styleUrls: ["./prevision-list.component.scss"]
})
export class PrevisionListComponent implements OnInit {
  title: string = "";
  type: string = "";
  info: any;
  dataSourceInfo: any;

  constructor(private previsionService: PrevisionService,
    public modale: NgbActiveModal) {
    this.info = this.previsionService.getInfo();
    this.title = "LISTE DES STRUCTURES ET AGENTS AYANT RENSEIGNÉ CETTE LIGNE";
  }

  ngOnInit() {}

  onClose() {}
}
