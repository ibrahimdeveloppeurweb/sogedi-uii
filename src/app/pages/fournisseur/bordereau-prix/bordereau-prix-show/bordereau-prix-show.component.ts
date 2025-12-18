import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { BordereauPrix } from '@core/models/tiers/bordereau-prix';
import { BordereauPrixService } from '@core/services/tiers/bordereau-prix.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-bordereau-prix-show',
  templateUrl: './bordereau-prix-show.component.html',
  styleUrls: ['./bordereau-prix-show.component.scss']
})
export class BordereauPrixShowComponent implements OnInit {

  form: FormGroup;
  title: string = '';
  prix: BordereauPrix;

  constructor(
    public modal: NgbActiveModal,
    private bordereauPrixService: BordereauPrixService,
  ) {
    this.prix = this.bordereauPrixService.getBordereauPrix()
    this.title = 'Détail sur le prix de la ressource ' +  this.prix.ressource[0].libelle ;
  }

  ngOnInit() {
  }
  onClose() {
    this.modal.close();
  }
}
