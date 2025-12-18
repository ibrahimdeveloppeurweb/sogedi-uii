import { Component, Input, OnInit } from '@angular/core';
import { RessourceAddComponent } from '../ressource/ressource-add/ressource-add.component';
import { PrixAchatShowComponent } from '../prixAchat/prix-achat-show/prix-achat-show.component';
import { DescriptionComponent } from '../description/description.component';
import { Ressource } from '@core/models/ressource/ressoure';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { StockService } from '@core/services/ressource/stock.service';
import { RessourceService } from '@core/services/ressource/ressource.service';
import { PrixAchatService } from '@core/services/ressource/prix-achat.service';
import { StockShowComponent } from '../stock/stock-show/stock-show.component';

@Component({
  selector: 'app-dash-board',
  templateUrl: './dash-board.component.html',
  styleUrl: './dash-board.component.scss'
})
export class DashBoardComponent implements OnInit {

  ressource: Ressource;
  @Input() widget: any;
  @Input() listing: any;
  @Input() prorata: boolean;
  @Input() service: string

  constructor(
    private modalService: NgbModal,
    private stockService: StockService,
    private ressourceService: RessourceService,
    private prixAchatService: PrixAchatService
  ) {
    this.ressourceService.getValueDashSingle(this.ressourceService.uuid).subscribe(res => {
      this.widget = res.widget
      this.listing = res.listing
    })
    this.ressourceService.show(this.ressourceService.uuid).subscribe((res: any) => {
      if (res) {
        this.ressource = res.data;
      }
    });
   }

  ngOnInit() {
  }

  AfficheDepreciationt(periodicite, methode?: string){
    this.ressourceService.description = periodicite
    this.ressourceService.methode = methode
    this.modall(DescriptionComponent, 'modal-basic-title', 'md', true, 'static', 'full-screen')
  }

  showPrixAchat(row) {
    this.prixAchatService.setPrixAchat(row)
    this.modall(PrixAchatShowComponent, 'modal-basic-title', 'xl', true, 'static')
  }
  showstock(row) {
    this.stockService.setStock(row);
    this.modall(StockShowComponent, 'modal-basic-title', 'xl', true, 'static')
  }

  edit() {
    this.ressourceService.edit = true;
    this.ressourceService.setRessource(this.ressource);
    this.modall(RessourceAddComponent, 'modal-basic-title', 'xl', true, 'static', 'full-screen')
  }


  modall(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
    }, (reason) => {});
  }

}

