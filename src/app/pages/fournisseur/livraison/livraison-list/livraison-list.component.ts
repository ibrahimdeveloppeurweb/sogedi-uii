import { Component, OnInit } from '@angular/core';
import { Livraison } from '@core/models/tiers/livraison';
import { LivraisonService } from '@core/services/tiers/livraison.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { LivraisonAddComponent } from '../livraison-add/livraison-add.component';
import { LivraisonShowComponent } from '../livraison-show/livraison-show.component';

@Component({
  selector: 'app-livraison-list',
  templateUrl: './livraison-list.component.html',
  styleUrls: ['./livraison-list.component.scss']
})
export class LivraisonListComponent implements OnInit {


  rotate = false;
  livraisons: Livraison[];

  constructor(
    private modalService: NgbModal,
    private livraisonService: LivraisonService
  ) {
    this.livraisons = this.livraisonService.getLivraisonList();
  }

  ngOnInit() {}

  showLivraison(row) {
    this.livraisonService.setLivraison(row)
    this.modal(LivraisonShowComponent, 'modal-basic-title', 'lg', true, 'static')
  }

  addLivraison(row){
    this.livraisonService.setLivraison(row);
    this.modal(LivraisonAddComponent, 'modal-basic-title', 'xl', true, 'static')
  }

  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
      if(result == 'new') {
        // this.livraisonService.getList().subscribe(res => { return this.livraisons = res; }, error => {});
      }
    }, (reason) => {});
  }

}
