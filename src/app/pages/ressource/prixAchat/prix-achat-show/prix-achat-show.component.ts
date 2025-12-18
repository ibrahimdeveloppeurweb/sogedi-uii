import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { PrixAchatService } from '@core/services/ressource/prix-achat.service';
import { RessourceService } from '@core/services/ressource/ressource.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-prix-achat-show',
  templateUrl: './prix-achat-show.component.html',
  styleUrl: './prix-achat-show.component.scss'
})
export class PrixAchatShowComponent implements OnInit {

  form: FormGroup;
  title: string = '';
  prixAchat: any;
  userSession = JSON.parse(localStorage.getItem('userSession'));
  constructor(
    public modal: NgbActiveModal,
    private prixAchatService: PrixAchatService,
    private ressourceService: RessourceService
  ) {
    this.prixAchat = this.prixAchatService.getPrixAchat();
    const nom = this.prixAchat.fourniseur ? this.prixAchat.fourniseur.nom : ''
    this.title = 'Détail sur le prix d\'achat chez le fornisseur ' + nom
  }

  ngOnInit() {
  } 

  printShowAchat(row){
    this.prixAchatService.printer('SHOW',  this.userSession.uuid, row.uuid, this.ressourceService.uuid);
  }
  
  onClose() {
    this.modal.close();
  }

}
