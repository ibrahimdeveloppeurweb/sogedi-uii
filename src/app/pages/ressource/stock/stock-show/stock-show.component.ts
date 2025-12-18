import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { StockService } from '@core/services/ressource/stock.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-stock-show',
  templateUrl: './stock-show.component.html',
  styleUrl: './stock-show.component.scss'
})
export class StockShowComponent implements OnInit {

  form: FormGroup;
  title: string = '';
  stock: any;

  constructor(
    public modal: NgbActiveModal,
    private stockService: StockService
  ) {
    this.stock = this.stockService.getStock() 
    const nom = this.stock.entrepot ? this.stock.entrepot.libelle : ''
    this.title = 'Détail sur l\'entrépôt ' + nom
  }

  ngOnInit() {
  } 
  onClose() {
    this.modal.close();
  }

}
