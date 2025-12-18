import { Component, ElementRef, OnInit, ViewChild } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { FormGroup } from "@angular/forms";

import Swal from "sweetalert2/dist/sweetalert2.js";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";

import { Location } from '@angular/common';
import { FilterService } from "@core/services/other/filter.service";
import { BesoinShowComponent } from "../../besoin/besoin-show/besoin-show.component";
import { EmitterService } from "@core/services/extra/emitter.service";
import { SortieAddComponent } from "../../sortie/sortie-add/sortie-add.component";
import { Globals } from "@core/helpers/globals";
import { environment } from "@env/environment";
import { SortieService } from "@core/services/moyens-generaux/sortie.service";
import { StockService as EntrepotService } from "@core/services/moyens-generaux/stock.service";
import { StockService } from "@core/services/ressource/stock.service";
import { RecueilBesoinService } from "@core/services/moyens-generaux/recueil-besoin.service";

@Component({
  selector: 'app-stock-show',
  templateUrl: './stock-show.component.html',
  styleUrls: ['./stock-show.component.scss']
})
export class StockShowComponent implements OnInit {
  stock: any;
  file: any;
  publicUrl = environment.publicUrl;
  filter: any;
  form: FormGroup;
  total: 0;
  totalS: number = 0;
  immatriculation: string = "";
  title: string = "";
  edit: boolean = false;
  userSession = Globals.user;
  type: string = "TABLEAU";
  submit: boolean = false;
  visible: boolean = false;
  etatTitle: string = "ETAT";
  categorieTitle: string = "";
  userTitle: string = "Crée par";
  nameTitle: string = "Libellé";
  libelleTitle: string = ''
  designationTitle: string = ''
  etatName: boolean = true
  Etatdesignation: Boolean = false
  EtatLibelle: Boolean = false
  showAttente: boolean = true;
  etatRow = [];
  categorieRow = [];
  listStocks = [];
  listSorties = [];
  stocks = [];
  viewFilter = false;
  dtOptions: any = {};
  widget: any;
  typeVehi: string;
  typeDefault:any;
  typeRow = [{ label: "VEHICULE", value: "VEHICULE" }];
  faker = [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }, { id: 5 }];
  sortiesAttente: number = 0;
  sorties: number = 0;

  @ViewChild("viewFile", { static: false }) previewFiles: ElementRef;

  constructor(
    public router: Router,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private route: ActivatedRoute,
    private location: Location,

    private sortieService: SortieService,   
    private filterService: FilterService,
    private entrepotService: EntrepotService,
    private stockService: StockService,
    private besoinService: RecueilBesoinService
  ) {
   this.entrepotService.show(this.route.snapshot.params["id"]).subscribe((res: any) => {
        if (res) {
          this.sorties = res.sortieMs.length 
          this.stocks = res.stocks.length
          res.sortieMs.forEach(element =>{
            if(element.etat === 'ATTENTE') {
              this.sortiesAttente += 1               
            }

            if(element.devis) {
              this.sorties += element.qte
            }
          })
          return (this.stock = res);
        }
      }); 
  }

  ngOnInit() {
  }

  onFilter($event) {
    this.filterService.type = this.type;
    this.filter = null;
    this.filterService.search($event, "parc/stock", null).subscribe(
      res => {
        this.filter = this.filterService.filter
        if (this.type === 'ENTREPOT') {
          // this.missions = res.data;
          // return this.missions;
        } else if (this.type === 'SUIVIT') {
          // this.courses = res.data;
          // return this.courses;
        } else if (this.type === 'APPRO') {
          // this.consommations = res.data;
          // return this.consommations;
        } 
      }, err => { })
  }

  onChangeLoad(bool?, type?) {
    if (type === "TABLEAU") {
      this.typeRow = [{ label: "ENTREPOT", value: "ENTREPOT" }];
      this.typeDefault = 'ENTREPOT'
      this.etatName = false
      this.entrepotService.show(this.route.snapshot.params["id"]).subscribe((res: any) => {
          if (res) {
            this.sorties = res.sortieMs.length 
            this.stocks = res.stocks.length
            res.sortieMs.forEach(element =>{
              if(element.etat === 'ATTENTE') {
                this.sortiesAttente += 1               
              }

              if(element.devis) {
                this.sorties += element.qte
              }
            })
            return (this.stock = res);
          }
        });
    } else if (type === "STOCK") {
      this.typeRow = [{ label: "VIDANGE", value: "VIDANGE" }];
      this.typeDefault = 'VIDANGE'
      this.etatName = true
      this.nameTitle = 'Numéro de vidange'
      this.etatRow = [
        { label: 'ACTIF', value: 'ACTIF' },
        { label: 'INACTIF', value: 'INACTIF' }
      ]; 
      this.getStocks()
     
    } else if (type === "SORTIE") {
      this.typeRow = [{ label: "VEHICULE", value: "VEHICULE" }];
      this.typeDefault = 'VEHICULE'
      this.getSorties()
    }
  }
  getStocks(){
    this.listStocks = [];  
    this.stockService.index(null, this.route.snapshot.params["id"]).subscribe((res: any) => {
        if (Array.isArray(res.data)) {
          this.listStocks = res.data; 
        } else if (res.data) {
          this.listStocks = [res.data]; 
        }  
        console.log(this.listStocks)  
      });

  }
  getSorties(){
    this.listSorties=[];
    this.stockService.index(this.route.snapshot.params["id"]).subscribe((res: any) => {
            this.listSorties = res.data
            console.log(this.listSorties)          
        });
  }

  add(type){
    if(type === 'SORTIE') {
      this.sortieService.edit = false;
      this.modal(SortieAddComponent, 'modal-basic-title', 'xl', true, 'static');
    }else {

    }
   
  }
  imprimer(row?){
    
  }
  showFile(file) {
    // this.entrepotService.setFile(file);
    // this.file = this.entrepotService.getFile();
    this.modal(this.previewFiles, "modal-basic-title", "xl", true, "static");
  }
  valide(row){
    Swal.fire({
      title: "",
      text: "Voulez-vous vraiment valider cette demande de sortie ?",
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: "Annuler",
      confirmButtonText: '<i class="fas fa-check"></i> Valider',
      confirmButtonColor: "#1bc943"
    }).then(willDelete => {
      if (willDelete.dismiss) {
      } else {
        const data = {
          jour: null,
          uuid: row.uuid
        };
         this.sortieService.validate(data).subscribe((res: any) => {
           if (res.status === "success") {
             // this.update(res.data);
             this.emitter.emit({ action: "BUDGET_ADD", payload: res });
             Swal.fire(
               "",
               "La validation a été éffectuée avec succès !",
               "success"
             );
           }
         });
      }
    });
  }

  printerstock(row): void {
    // this.entrepotService.getPrinter("SHOW", this.userSession.uuid, row.uuid);
  }
  onSelectStock(list){
    this.listStocks = [];

    if (list === "ATTENTE") {
      this.showAttente = true;
      this.sortieService.index().subscribe(
        (res: any) => {
          if (Array.isArray(res)) {
            console.log('res.data',res)
            res.forEach(element => {
              if(element.etat === "ATTENTE") {
                this.listStocks.push(element); 
              }          
            });
          } else if (res.data) {
            console.log('res.data',res)
            [res].forEach(element => {
              if(element.traitement === 'ATTENTE') {
                this.listStocks.push(element); 
              }          
            });
          }    
          console.log('listStocks',this.listStocks)                      

        },
        error => {}
      );

    } else {
      this.showAttente = false;
      this.sortieService.index().subscribe(
        (res: any) => {
          if (Array.isArray(res.data)) {
            res.data.forEach(element => {
              if(element.etat === "VALIDE") {
                this.listStocks.push(element); 
              }          
            });
          } else if (res.data) {
            [res.data].forEach(element => {
              if(element.traitement === 'VALIDE') {
                this.listStocks.push(element); 
              }          
            });            
          }    
          console.log('listStocks',this.listStocks)                      
        },
        error => {}
      );
    }

  }
  onViewFilter(bool, type?) {
    this.viewFilter = bool;
    if (type == "MISSION") {
      this.type = "MISSION";
      this.onChangeLoad(this.type);
    } else if (type == "INTERVENTION") {
      this.type = "INTERVENTION";
      this.onChangeLoad(this.type);
    } else if (type == "VIDANGE") {
      this.type = "VIDANGE";
      this.onChangeLoad(this.type);
    } else if (type == "VISITE") {
      this.type = "VISITE";
      this.onChangeLoad(this.type);
    } else if (type == "CONTRAVENTION") {
      this.type = "CONTRAVENTION";
      this.onChangeLoad(this.type);
    } else if (type == "ASSURANCE") {
      this.type = "ASSURANCE";
      this.onChangeLoad(this.type);
    } else if (type == "CONSOMMATION") {
      this.type = "CONSOMMATION";
      this.onChangeLoad(this.type);
    } else if (type == "COURSE") {
      this.type = "COURSE";
      this.onChangeLoad(this.type);
    } else if (type == "AGENT") {
      this.type = "AGENT";
      this.onChangeLoad(this.type);
    } else if (type == "CHAUFFEUR") {
      this.type = "CHAUFFEUR";
      this.onChangeLoad(this.type);
    } else if (type == "STATIONNEMENT") {
      this.type = "STATIONNEMENT";
      this.onChangeLoad(this.type);
    } else if (type == "PATENTE") {
      this.type = "PATENTE";
      this.onChangeLoad(this.type);
    }
  }
  goBack() {
    this.location.back();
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
        result => {
          if(result == 'new'){
          this.getSorties()
          this.getStocks()
        }
        },
        reason => {}
      );
  }

  show(row) {
    // this.besoinService.setBesoin(row);
    // this.besoinService.setInterface("GESTION");
    this.modal(BesoinShowComponent, "modal-basic-title", "xl", true, "static");
  }
  
  deleteStock(item) {
    Swal.fire({
      title: "",
      text: "Voulez-vous vraiment supprimer cet enrégistrement ?",
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: "Annuler",
      confirmButtonText: 'Supprimer <i class="fas fa-trash-alt"></i>',
      confirmButtonColor: "#d33"
    }).then(willDelete => {
      if (willDelete.dismiss) {
      } else {
        // this.entrepotService.getDelete(item.uuid).subscribe((res: any) => {
        //   if (res.status === "success") {
        //     this.router.navigate(["/admin/parc/flotte/stock/"]);
        //     Swal.fire(
        //       "",
        //       "La suppression a été éffectuée avec succès !",
        //       "success"
        //     );
        //   }
        // });
      }
    });
  }
  open(matriceProjet) {
    this.modalService
      .open(matriceProjet, {
        ariaLabelledBy: "modal-basic-title",
        size: "lg",
        centered: true,
        backdrop: "static"
      })
      .result.then(
        result => {},
        reason => {}
      );
  }
  validation(item) {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: 'btn btn-success ml-1',
        cancelButton: 'btn btn-warning  ml-1'
      },
      buttonsStyling: false
    })

    swalWithBootstrapButtons.fire({
      title: '',
      text: "Voulez-vous demarer l'intervention ?",
      showCancelButton: false,
      showCloseButton: true,
      // cancelButtonText: '<i class="fas fa-window-close"></i> Rejeter',
      confirmButtonText: '<i class="fas fa-check"></i> Valider',
      confirmButtonColor: '#1bc943',
    }).then((result: any) => {
      if (result.isConfirmed) {
      } else if (result.dismiss === Swal.DismissReason.cancel) {
      } else if (result.dismiss == 'backdrop') {

      } else if (result.value == true) {
        // this.entrepotService.validate(item.uuid).subscribe((res: any) => {
        //   if (res.status === 'success') {
        //     const index = this.stocks.findIndex(x => x.id === item.id);
        //     if (index !== -1) { this.stocks.splice(index, 1); }
        //     Swal.fire('', 'La validation a été éffectuée avec succès !', 'success');
        //   }
        // });
      }
    })
  }
  get f() {
    return this.form.controls;
  }
}
