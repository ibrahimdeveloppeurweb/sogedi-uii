import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { DevisTiers } from '@core/models/tiers/devis';
import { DevisTiersService } from '@core/services/tiers/devis.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-devis-show',
  templateUrl: './devis-show.component.html',
  styleUrls: ['./devis-show.component.scss']
})
export class DevisShowComponent implements OnInit {

  form: FormGroup;
  title: string = '';
  devis: DevisTiers;

  totalRemise: number = 0;
  totalHt: number = 0;
  totalTtc: number = 0;
  totalTva: number = 0;
  total: number = 0;

  constructor(
    public modal: NgbActiveModal,
    private devisService: DevisTiersService,
  ) {
    this.devis = this.devisService.getDevis()
    this.onTotalTtc()
  }

  onTotalTtc() {
    let totalRemise = 0;
    let totalOptionHT = 0;
    let totalOptionTVA = 0;
    let totalOptionTTC = 0;
    this.devis.ressources.forEach(elem => {
      var totalHt = (elem.prixUnitaire * elem.quantite)
      var remise = ( (totalHt * elem.remise) / 100)
      var totalHtRemise = totalHt - remise
      var Tva = ( (totalHtRemise * elem.tva) / 100)
      var totalTtc = totalHtRemise + Tva

      totalRemise += remise;
      totalOptionHT += totalHt;
      totalOptionTVA += Tva;
      totalOptionTTC += totalTtc
    })
    this.totalRemise = totalRemise;
    this.totalHt = totalOptionHT >= 0 ? totalOptionHT : 0;
    this.totalTva = totalOptionTVA >= 0 ? totalOptionTVA : 0;
    this.totalTtc = (totalOptionTTC >= 0) ? totalOptionTTC : 0;
  }

  ngOnInit() {
  }
  onClose() {
    this.modal.close();
  }


}
