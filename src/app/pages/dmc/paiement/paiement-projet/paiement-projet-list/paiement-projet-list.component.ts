import { Router } from '@angular/router';
import { environment } from '@env/environment';
import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2/dist/sweetalert2.js';
// import { ThemeOptions } from '@core/theme-options';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
// import { Globals } from '@core/theme/shared/utils/globals';
import { Paiement } from '@core/models/tresorerie/paiement';
import { FilterService } from '@core/services/other/filter.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { PaiementService } from '@core/services/tresorerie/paiement.service';
import { PaiementProjetAddComponent } from '../paiement-projet-add/paiement-projet-add.component';
import { PaiementProjetShowComponent } from '../paiement-projet-show/paiement-projet-show.component';
import { NgxPermissionsService } from 'ngx-permissions';

@Component({
  selector: 'app-paiement-projet-list',
  templateUrl: './paiement-projet-list.component.html',
  styleUrls: ['./paiement-projet-list.component.scss']
})
export class PaiementProjetListComponent implements OnInit {
  filter: any;
  etatRow = [];
  plannings = [];
  categorieRow = [];
  paiements: Paiement[] = [];
  etatTitle: string = "";
  type: string = "PAIEMENT";
  categorieTitle: string = "";
  userTitle: string = "Crée par";
  nameTitle: string = "Nom / Raison sociale";
  dtOptions: any = {};
  visible: boolean = false;
  // userSession = Globals.user;
  env = environment.production;
  typeRow = [
    { label: "PAIEMENT", value: "PAIEMENT" }
  ];
  constructor(
    public router: Router,
    // public globals: ThemeOptions,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private filterService: FilterService,
    private paiementService: PaiementService,
    private permissionsService: NgxPermissionsService
  ) {
    const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
    this.permissionsService.loadPermissions(permission);
    // this.paiementService.getList().subscribe(
    //   res => {
    //     if(res) {this.paiements = res}
    //   },
    //   error => {}
    // );
  }

  ngOnInit() {
    // this.dtOptions = Globals.dataTable;
  }
  onFilter($event) {
    this.filterService.type = this.type;
    this.filter = null
    this.paiements = []
    this.filterService.search($event, 'dmc/marche', null).subscribe(
      res => {
        this.filter = this.filterService.filter
        if(this.type === 'PAIEMENT'){
          this.paiements = res.data
          return this.paiements ;
        }
      }, err => { }
    )
  }
  onChangeLoad($event) {
    this.type = $event
    if($event === 'PAIEMENT'){
      this.visible = false;
      // this.paiementService.getList().subscribe((res) => {
      //   return this.paiements = res; }, error => {}
      // );
    }
  }
  show(row) {
    this.paiementService.setPaiement(row);
    this.modal(PaiementProjetShowComponent, "modal-basic-title", "xl", true, "static");
  }
  add() {
    this.modalService.dismissAll();
    this.modal(PaiementProjetAddComponent, "modal-basic-title", "xl", true, "static");
  }
  edit(row) {
    this.paiementService.setPaiement(row);
    this.paiementService.edit = true;
    this.modal(PaiementProjetShowComponent, "modal-basic-title", "xl", true, "static");
  }
  print(row) {
    // this.paiementService.getPrinter('SHOW', this.userSession.uuid, row.uuid);
  }
  onPrinter(row) {
    // this.paiementService.getPrinter('LISTE',  this.userSession.uuid, this.filter);
  }
  delete(item) {
    // Swal.fire({
    //   title: "",
    //   text: "Voulez-vous vraiment supprimer cet enrégistrement ?",
    //   showCancelButton: true,
    //   showCloseButton: true,
    //   cancelButtonText: "Annuler",
    //   confirmButtonText: 'Supprimer <i class="fas fa-trash-alt"></i>',
    //   confirmButtonColor: "#d33"
    // }).then(willDelete => {
    //   if (willDelete.dismiss) {
    //   } else {
    //     this.paiementService.getDelete(item.uuid).subscribe((res: any) => {
    //       if (res.status === "success") {
    //         const index = this.paiements.findIndex(x => x.id === item.id);
    //         if (index !== -1) {
    //           this.paiements.splice(index, 1);
    //         }
    //         Swal.fire(
    //           "",
    //           "La suppression a été éffectuée avec succès !",
    //           "success"
    //         );
    //       }
    //     });
    //   }
    // });
  }
  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then(result => {}, reason => {}
    );
  }
}
