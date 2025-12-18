import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { DemandeCotationService } from '@core/services/tiers/demande-cotation.service';
import { DemandePrix } from '@core/models/tiers/demande-prix';

import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-demande-show',
  templateUrl: './demande-show.component.html',
  styleUrls: ['./demande-show.component.scss']
})
export class DemandeShowComponent implements OnInit {


  form: FormGroup;
  title: string = '';
  demandePrix: DemandePrix;
  ressources: any[] = []
  tiersDevi: any[] = []

  constructor(
    public modal: NgbActiveModal,
    private demandeService: DemandeCotationService,
  ) {
    this.demandePrix = this.demandeService.getDemandePrix()
    this.title = 'Détail sur la demande ' + this.demandePrix.code
    this.ressources = []
    this.tiersDevi = []
  }

  ngOnInit() {
  }
  onClose() {
    this.modal.close();
  }

}
