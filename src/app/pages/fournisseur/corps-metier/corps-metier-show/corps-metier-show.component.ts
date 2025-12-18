import { Component, OnInit } from '@angular/core';
import { CorpsMetier } from '@core/models/tiers/corps-metier';
import { CorpsMetierService } from '@core/services/tiers/corps-metier.service';
// import { Globals } from '@core/theme/shared/utils/globals';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-corps-metier-show',
  templateUrl: './corps-metier-show.component.html',
  styleUrls: ['./corps-metier-show.component.scss']
})
export class CorpsMetierShowComponent implements OnInit {

  title = '';
  corpsMetier: CorpsMetier;
  // userSession = Globals.user

  constructor(
    public modale: NgbActiveModal,
    private modalService: NgbModal,
    private corpsMetierService: CorpsMetierService
  ) {
    this.corpsMetier = this.corpsMetierService.getCorpsMetier()
    this.title = "Détails du corps de métier " + this.corpsMetier.libelle
  }

  ngOnInit(): void {
  }

}
