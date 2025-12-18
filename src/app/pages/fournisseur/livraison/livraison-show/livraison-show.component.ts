import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Livraison } from '@core/models/tiers/livraison';
import { LivraisonService } from '@core/services/tiers/livraison.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-livraison-show',
  templateUrl: './livraison-show.component.html',
  styleUrls: ['./livraison-show.component.scss']
})
export class LivraisonShowComponent implements OnInit {

  form: FormGroup;
  title: string = '';
  livraison: Livraison;

  constructor(
    public modal: NgbActiveModal,
    private livraisonService: LivraisonService,
  ) {
    this.livraison = this.livraisonService.getLivraison()
    this.title = 'Détail de la livraison'+' '+ this.livraison.code
  }

  ngOnInit() {
  }
  onClose() {
    this.modal.close();
  }

}
