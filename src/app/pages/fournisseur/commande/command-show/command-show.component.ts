import { FormGroup } from '@angular/forms';
import { Component, OnInit } from '@angular/core';
import { Commande } from '@core/models/tiers/commande';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { CommandeService } from '@core/services/tiers/commande.service';

@Component({
  selector: 'app-command-show',
  templateUrl: './command-show.component.html',
  styleUrls: ['./command-show.component.scss']
})
export class CommandShowComponent implements OnInit {

  form: FormGroup;
  title: string = '';
  commande: Commande;

  totalRemise: any;
  totalMontantHT: any;
  totalMontantTVA: any;
  totalTVA: any;
  totalTTC: any;
  montantTotalTaxes: any = 0;
  totalTaxes: any = 0;

  constructor(
    public modal: NgbActiveModal,
    private commandService: CommandeService,
  ) {
    this.commande = this.commandService.getCommand()
    console.log('this.commande', this.commande)
    if(this.commande && this.commande.devis && this.commande.devis.taxes){
      this.commande.devis.taxes.forEach(elt => {
        this.totalTaxes += elt.valeur
      });
      this.montantTotalTaxes = this.commande.devis.montantHT * this.totalTaxes / 100
    }
    this.hydrate();
    this.title = 'Détail sur la commande'
  }

  ngOnInit() {
  }

  hydrate() {
    this.totalRemise = 0;
    this.totalMontantHT = 0;
    this.totalMontantTVA = 0;
    this.totalTVA = 0;
    this.totalTTC = 0;

    this.commande.options.forEach(elt => {
      this.totalRemise += elt.remise
      this.totalTVA += elt.tva
      this.totalTTC += elt.total
    });
    this.totalMontantHT = this.totalTTC - 0.18*this.totalTTC;
  }
  onClose() {
    this.modal.close();
  }
}
