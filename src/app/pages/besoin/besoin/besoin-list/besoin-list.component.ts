import { Component, Input, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { EmitterService } from "@core/services/extra/emitter.service";
import { FilterService } from "@core/services/other/filter.service";
// import { ThemeOptions } from "@appRoot/theme-options";
// import { ImportationComponent } from "@theme/shared/components/importation/importation.component";
// import { Globals } from "@theme/shared/utils/globals";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { NgxPermissionsService } from "ngx-permissions";
import { BesoinAddComponent } from "../besoin-add/besoin-add.component";
// import { RecueilBesoinService } from "@appRoot/service/moyens-generaux/recueil-besoin.service";
import { BesoinShowComponent } from "../besoin-show/besoin-show.component";
import { EngagementListComponent } from "../../engagement/engagement-list/engagement-list.component";
// import { EngagementService } from "@appRoot/service/moyens-generaux/engagement.service";
import { EngagemenAddComponent } from "../../engagement/engagemen-add/engagemen-add.component";
import Swal from "sweetalert2";
// import { SortieService } from "@appRoot/service/moyens-generaux/sortie.service";
import { SortieAddComponent } from "../../sortie/sortie-add/sortie-add.component";
import { TokenStorageService } from "@core/services/extra/token-storage.service";
import { RecueilBesoinService } from "@core/services/moyens-generaux/recueil-besoin.service";
import { SortieComponent } from "@pages/besoin/sortie/sortie/sortie.component";

@Component({
  selector: "app-besoin-list",
  templateUrl: "./besoin-list.component.html",
  styleUrls: ["./besoin-list.component.scss"]
})
export class BesoinListComponent implements OnInit {
  @Input() besoins: any[];
  @Input() interface: string = "ADMINISTRATION";
  dtOptions: any = {};
  typeList: string = "liste";
  besoins_detailles: any[] = [];
  ressourceList: any[] = [];
  filter: any;
  // userSession = Globals.user;
  type: string = "BESOIN";
  visible: boolean = false;
  showAttente: boolean = true;
  total: number = 0;
  etatTitle: string = "";
  categorieTitle: string = "Type d'intervention";
  userTitle: string = "Crée par";
  showNameTitle: boolean = true;
  nameTitle: string = "Immatriculation véhicule";
  etatRow = [];
  categorieRow = [
    { label: "BESOIN", value: "BESOIN" },
    { label: "MAINTENANCE", value: "MAINTENANCE" }
  ];
  typeRow = [{ label: "INTERVENTION", value: "INTERVENTION" }];
 currentUser: any;
  constructor(
    public router: Router,
    // public globals: ThemeOptions,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private filterService: FilterService,
    // private sortieService: SortieService,
    private besoinService: RecueilBesoinService,
    // private engagementService: EngagementService,
    private tokenService : TokenStorageService,
    private permissionsService: NgxPermissionsService
  ) {
    // this.besoinService.getList().subscribe(res => {
    //   return this.besoins = res; }, error => { }
    //   );

    const permissions = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permissions);
     this.currentUser = this.tokenService.getDataToken();    
  }

  ngOnInit() {
    // this.emitter.event.subscribe(data => {
    //   switch (data.action) {
    //     case "BESOIN_ADD" || "BESOIN_UPDATED":
    //       this.loadBesoin();
    //       break;
    //     default:
    //       break;
    //   }
    // });
  }

  loadBesoin() {
    this.besoinService.index().subscribe(
      res => {
        return (this.besoins = res);
      },
      error => {}
    );
  }
  onFilter($event) {
    this.filterService.type = this.type;
    this.filter = null;
    this.besoins = [];
    this.filterService
      .search($event, "moyen-generaux/engagement", null)
      .subscribe(
        res => {
          this.filter = this.filterService.filter;

          if (this.type === "BESOIN") {
            // res.data.forEach(element =>{
            //   if(element.devis) {
            //     this.total += (element.devis.montant + element.devis.totalRessource + element.devis.totalTva)
            //   }
            // })
            this.besoins = res.data;
          }
        },
        err => {}
      );
  }
  onPrinter() {
    this.besoinService.printer("LISTE", this.currentUser.uuid, this.filter);
  }
  onExport() {
    if (this.type === "BESOIN") {
      this.besoinService.getExport(this.currentUser.uuid, this.filter);
    }
  }
  printerBesoin(row): void {
     this.besoinService.printer("SHOW", this.currentUser.uuid, row.uuid);
  }
  onImport() {
    // this.modalService.dismissAll();
    // const modalRef = this.modalService.open(ImportationComponent);
    // modalRef.componentInstance.type = this.type;
  }
  onChangeLoad($event) {
    this.type = $event;
    if ($event === "INTERVENTION") {
      this.nameTitle = "Immatriculation Véhicule";
      this.showNameTitle = true;
      this.visible = true;
    }
  }

  onSelectStock(list) {
    if (list === "ATTENTE") {
      this.showAttente = true;
      this.besoins = [];
      this.besoinService.index().subscribe(
        res => {
          res.forEach(element => {
            if(element.traitement === 'ATTENTE') {
              this.besoins.push(element); 
            }            
          });
        },
        error => {}
      );

    } else {
      this.showAttente = false;
      this.besoins = [];
      this.besoinService.index().subscribe(
        res => {
          res.forEach(element => {
            if(element.traitement !=='ATTENTE') {
              this.besoins.push(element); 
            }          
          });            
        },
        error => {}
      );
    }
  }

  show(row) {
    this.besoinService.setBesoin(row);
    this.besoinService.setInterface("GESTION");
    this.modal(BesoinShowComponent, "modal-basic-title", "xl", true, "static");
  }

  sortie(row) {
     this.modalService.dismissAll();
    this.besoinService.setBesoin(row);
    this.besoinService.edit = false;
    console.log("row", row);
    
    this.modal(SortieComponent, "modal-basic-title", "xl", true, "static");
  }

  onSelect(row: any) {
    if (row.selected) {
      this.ressourceList = this.ressourceList.filter(item => item !== row);
    } else {
      this.ressourceList = [...this.ressourceList, row];
    }
    this.visible = this.ressourceList.length == 0 ? false : true;
  }

  addReparation() {
    // this.modalService.dismissAll();
    // this.besoinService.edit = false;
    // this.modal(BesoinAddComponent, "modal-basic-title", "xl", true, "static");
  }

  rowValidateBudget(row) {}
  notifier(row) {}

  edit(row) {
    this.modalService.dismissAll();
    this.besoinService.setBesoin(row);
    this.besoinService.edit = true;
    this.modal(BesoinAddComponent, "modal-basic-title", "xl", true, "static");
  }

  delete(item) {
      const swalWithBootstrapButtons = Swal.mixin({
            customClass: { confirmButton: "btn btn-danger ms-2", cancelButton: "btn btn-light" },
            buttonsStyling: false
          });
          swalWithBootstrapButtons.fire({
            title: "Spprimer",
            text: "Voulez-vous supprimer cet enregistrement ?",
            icon: "question",
            showCancelButton: true,
            confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
            cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
            reverseButtons: true
          }).then((result) => {
            if (result.isConfirmed) {
              const deletion = this.besoinService.getDelete(item.uuid).subscribe((res) => {
                if (res.status === 'success') {
                  this.loadBesoin()
                }
              })
             
            } else if (result.dismiss === Swal.DismissReason.cancel) {}
          });
      
  }
  printerBudget(row) {}

  addBesoin() {
    // this.modalService.dismissAll();
    // this.engagementService.setListSelect(this.ressourceList);
    // this.engagementService.edit = false;
    // this.modal(
    //   EngagemenAddComponent,
    //   "modal-basic-title",
    //   "xl",
    //   true,
    //   "static"
    // );
  }

  onSelectList(list) {
    this.typeList = list;
    if (list === "liste") {
    } else {
      console.log("besoins", this.besoins);
      this.besoins_detailles = [];
      this.besoins.forEach(row => {
        row.options.forEach(element => {
          let data = {
            libelle: row.libelle,
            code: row.code,
            uuid: row.uuid,
            optionUuid: element.uuid,
            id: row.id,
            text: row.text,
            selected: false,
            type: "BESOIN",
            priorite: row.priorite,
            agent: row.agent,
            qte: element.qte,
            stock: element.designation.totalQtStock
              ? element.designation.totalQtStock
              : 0,
            cout: (row.cout ? row.cout : 0) * element.qte,
            prix: row.cout,
            etatCourant: row.etatCourant,
            designation: element.designation,
            unite: element.designation.unite,
            createdAt: element.createdAt
          };
          this.besoins_detailles.push(data);
        });
      });
    }
  }
  modal(component, type, size, center, backdrop) {
    this.modalService
      .open(component, {
        ariaLabelledBy: type,
        size: size,
        centered: center,
        backdrop: backdrop
      })
      .result.then(
        (result: any) => {},
        reason => {}
      );
  }
}
