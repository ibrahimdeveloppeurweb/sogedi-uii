import Swal from 'sweetalert2';
import { Component, Input } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Stock } from '@core/models/ressource/stock';
import { StockAddComponent } from '../stock-add/stock-add.component';
import { EmitterService } from '@core/services/extra/emitter.service';
import { StockShowComponent } from '../stock-show/stock-show.component';
import { StockService } from '@core/services/ressource/stock.service';
import { RessourceService } from '@core/services/ressource/ressource.service';
import { DescriptionComponent } from '@pages/ressource/description/description.component';

@Component({
  selector: 'app-stock-list',
  templateUrl: './stock-list.component.html',
  styleUrl: './stock-list.component.scss'
})
export class StockListComponent {

  @Input() stocks: Stock[];
  @Input() quantites: number
  @Input() montants: number

  rotate: false
  filter : any

  constructor(
    private modalService: NgbModal,
    private stockService: StockService,
    private ressourceService: RessourceService,
    private emitter: EmitterService,
  ) {
  }

  ngOnInit() {
    this.getSTock();
    this.emitter.event.subscribe((data) => {
      if (data.action === 'STOCK_ADD') {
        this.appendToList(data.payload);
      }
      if (data.action === 'STOCK_UPDATED') {
        this.update(data.payload);
      }
    });
  }

  appendToList(row): void {
    this.stocks.unshift(row);
  }
  update(row): void {
    const index = this.stocks.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.stocks[index] = row;
    }
  }

  AfficheStock(type){
    this.ressourceService.description = type
    this.modal(DescriptionComponent, 'modal-basic-title', 'md', true, 'static', 'full-screen')
  }

  editStock(row) {
    this.stockService.setStock(row);
    this.stockService.edit = true;
    this.modal(StockAddComponent, 'modal-basic-title', 'lg', true, 'static')
  }
  showstock(row) {
    this.stockService.setStock(row);
    this.modal(StockShowComponent, 'modal-basic-title', 'xl', true, 'static')
  }
  getSTock(){
    this.stockService.index(this.ressourceService.uuid).subscribe((res: any) => {
      this.stocks = res.data;
      let quantite = 0
      let montant = 0
      this.stocks.forEach((item: any) => {
        quantite += Number(item.quantite)
        montant += Number(item.valeur)
      })
      this.quantites = quantite
      this.montants = montant
    });
  }
  delete(row) {
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment supprimer cet enrégistrement ?',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="fas fa-trash-alt"></i> Supprimer',
      confirmButtonColor: '#d33',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        this.stockService.delete(row.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            const index = this.stocks.findIndex((x) => {
              return x.uuid === row.uuid;
            });
            if (index !== -1) {
              this.stocks.splice(index, 1);
            }
            Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
          }
        });
      }
    });
  }

  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
    }, (reason) => {});
  }

}
