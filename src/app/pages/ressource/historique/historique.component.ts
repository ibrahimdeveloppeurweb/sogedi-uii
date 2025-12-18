import { Component, Input, OnInit } from '@angular/core';
import { PrixAchat } from '@core/models/ressource/prix-achat';
import { PrixAchatService } from '@core/services/ressource/prix-achat.service';
import { RessourceService } from '@core/services/ressource/ressource.service';

@Component({
  selector: 'app-historique',
  templateUrl: './historique.component.html',
  styleUrl: './historique.component.scss'
})
export class HistoriqueComponent implements OnInit {


  dtOptions: any = {};

  @Input() prixPondere: number
  @Input() meilleureMontant: number
  @Input() historiques: any[]
  @Input() PrixUnitaire: any[]
  @Input() AncienPrix: any[]
  @Input() Tiers: any[]
  filter : any
  userSession = JSON.parse(localStorage.getItem('userSession') || '{}');
  constructor(
    private historiqueService: PrixAchatService,
    private ressourceService: RessourceService
  ) {
  }

  ngOnInit() {
    this.getHistorique();
  }

  printer(){
    this.historiqueService.getPrinterHistorique('LISTE',  this.userSession.uuid, this.filter, this.ressourceService.uuid);
  }
  getHistorique(){
    this.historiqueService.index(this.ressourceService.uuid, null).subscribe((res: any) => {
      this.historiques = res.data
    })
    this.historiqueService.getHistorique(this.ressourceService.uuid).subscribe((res:any) => {
      let prixUnitaire = []
      let ancienPrix = []
      let tiers = []
      res.data.forEach((item: any) => {
        prixUnitaire.push(Number(item.prixUnitaire))
        ancienPrix.push(Number(item.ancien))
        tiers.push(item.fournisseur.nom)
      })
      this.PrixUnitaire = prixUnitaire
      this.AncienPrix = ancienPrix
      this.Tiers = tiers
    })
  }

}
