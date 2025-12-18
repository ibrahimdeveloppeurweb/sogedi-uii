import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Livraison } from '@core/models/tiers/livraison';
import { LivraisonService } from '@core/services/tiers/livraison.service';

@Component({
  selector: 'app-livraison-add',
  templateUrl: './livraison-add.component.html',
  styleUrls: ['./livraison-add.component.scss']
})
export class LivraisonAddComponent implements OnInit {

  form: FormGroup;
  title: string = '';
  livraison: Livraison;

  constructor(
    public modal: NgbActiveModal,
    private livraisonService: LivraisonService )
    {
    this.livraison = this.livraisonService.getLivraison();
    this.title = 'Nouvel approvissionnemt pour la command ' + this.livraison.code
  }

  ngOnInit(): void {
  }

  onClose() {
    this.form.reset()
    this.modal.close('ferme');
  }

}
