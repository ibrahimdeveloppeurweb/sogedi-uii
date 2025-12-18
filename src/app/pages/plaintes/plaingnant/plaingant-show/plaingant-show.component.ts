import { Component, OnInit } from "@angular/core";
import { Location } from "@angular/common";
import { Plaignant } from "@core/models/plainte/plaignant";
import { environment } from "@env/environment";
import Swal from "sweetalert2/dist/sweetalert2.js";
import { ActivatedRoute, Router } from "@angular/router";
// import { ThemeOptions } from "@appRoot/theme-options";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { EmitterService } from "@core/services/extra/emitter.service";
import { UtilisateurService } from "@core/services/setting/utilisateur.service";
import { NgxPermissionsService } from "ngx-permissions";
import { DateHelperService } from "@core/helpers/date-helper.service";
import { PlaignantService } from "@core/services/indemnisation/plaignant.service";
// import { Globals } from "@shared/utils/globals";
import { PlaingantAddComponent } from "@pages/plaintes/plaingnant/plaingant-add/plaingant-add.component";
import { FileItem } from "@core/models/gestion-fichier/file-item";
import { PlainteService } from "@core/services/plainte/plainte.service";
import { Carriere } from "@core/models/rh/carriere";
import { Plainte } from "@core/models/plainte/plainte";
// import {Utilisateur} from "@model/setting/utilisateur";
import {PlainteAddComponent} from "@pages/plaintes/plainte/plainte-add/plainte-add.component";
import {QualificationAddComponent} from "@pages/plaintes/plainte/qualification-add/qualification-add.component";

@Component({
  selector: "app-plaingant-show",
  templateUrl: "./plaingant-show.component.html",
  styleUrls: ["./plaingant-show.component.scss"]
})
export class PlaingantShowComponent implements OnInit {
  publicUrl = environment.publicUrl;
  action = true;
  plaignants: Plaignant[] = [];
  plaignant: Plaignant;
  plaintes: Plainte[] = [] ;
  type = "PLAINGNANT";
  visible = false;
  etatTitle = "";
  categorieTitle = "";
  userTitle = "Crée par";
  nameTitle = "Nom / Raison sociale";
  etatRow = [];
  categorieRow = [];
  typeRow = [{ label: "PLAIGNANT", value: "PLAINGNANT" }];
  viewFilter = false;
  // userSession = Globals.user;
  fileItems: FileItem[] = [];
  fileItemsShared: FileItem[] = [];
  imageItemToDisplay: any = {};
  // dtOptions: any = Globals.dataTable;
  isLoading = true;
  user: string;
  public url = environment.publicUrl;
  typeDefault = "PLAINGNANT";

  constructor(
    private router: Router,
    private _location: Location,
    // public globals: ThemeOptions,
    private route: ActivatedRoute,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private plainteService: PlainteService,
    private plaignantService: PlaignantService,
    private utilisateurService: UtilisateurService,
    private permissionsService: NgxPermissionsService
  ) {

    // const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
    // this.permissionsService.loadPermissions(permission);

    // if (this.userSession.uuid === this.route.snapshot.params.id) {

    //   this.utilisateurService.getSingle(this.userSession.uuid).subscribe(res => {

    //     if (res) {
    //       this.user = res.plaignant.uuid;
    //       this.onChangeLoad(this.type);
    //     }
    //   });
    // } else {
    //   this.user = this.route.snapshot.params.id;
    //   this.onChangeLoad(this.type);
    // }
  }

  ngOnInit() {
    // this.emitter.event.subscribe((data) => {
    //   if (data.action === 'EXPLICATION_REPONSE') {
    //     this.update(data.payload);
    //   }
    //   if (data.action === 'CONTRAT_UPDATED') {
    //     this.updateContrat(data.payload);
    //   }
    //   if (data.action === 'RESILIATION_ADD') {
    //     this.resiliate(data.payload);
    //   }
    // });
  }

  // onChangeLoad(type): void {
  //   if (type === "PLAINGNANT") {
  //     if (!this.plaignant) {
  //       this.plaignantService.getSingle(this.route.snapshot.params.id)
  //         .subscribe(
  //           (res: any) => {
  //             if (res) {
  //               console.log(res);
  //               return (this.plaignant = res);
  //             }
  //           }
  //         );
  //     }
  //   } else if(type === 'PLAINTE'){
  //     this.typeDefault = 'PLAINTE';
  //     this.typeRow = [{ label: 'PLAINTE', value: 'PLAINTE' }]

  //     console.log(type);
  //     this.plaignantService.getSingle(this.route.snapshot.params.id)
  //       .subscribe(
  //         (res: any) => {
  //           if (res) {
  //             console.log(res.plaintes);
  //             return (this.plaintes = res.plaintes);
  //           }
  //         }
  //       );
  //   }
  // }
  // onViewFilter(bool, type?) {
  //   this.viewFilter = bool;
  //   if(type == 'PLAINTE') {
  //     this.type = 'PLAINTE'
  //     this.onChangeLoad(this.type)
  //   }
  // }
  // onSubStringLongName(str: string): any {
  //   if (str !== null) {
  //     if (str.length > 35) {
  //       return str.substring(0, 35) + ' ...';
  //     } else {
  //       return str;
  //     }
  //   } else {
  //     return '';
  //   }
  // }
  // edit(item) {
  //   this.plaignantService.setPlaignant(item);
  //   this.plaignantService.edit = true;
  //   this.modal(
  //     PlaingantAddComponent,
  //     "modal-basic-title",
  //     "xl",
  //     true,
  //     "static"
  //   );
  // }
  // onViewFilter(bool, type?) {
  //   this.viewFilter = bool;
  //   if(type == 'CONTRAT') {
  //     this.type = 'CONTRAT'
  //     this.onChangeLoad(this.type)
  //   } else if(type == 'OBJECTIF') {
  //     this.type = 'OBJECTIF'
  //     this.onChangeLoad(this.type)
  //   } else if(type == 'EXPLICATION') {
  //     this.type = 'EXPLICATION'
  //     this.onChangeLoad(this.type)
  //   } else if(type == 'ABSENCE') {
  //     this.type = 'ABSENCE'
  //     this.onChangeLoad(this.type)
  //   } else if(type == 'MISSION') {
  //     this.type = 'MISSION'
  //     this.onChangeLoad(this.type)
  //   } else if(type == 'SALAIRE') {
  //     this.type = 'SALAIRE'
  //     this.onChangeLoad(this.type)
  //   } else if(type == 'RESSOURCE') {
  //     this.type = 'RESSOURCE'
  //     this.onChangeLoad(this.type)
  //   } else if (type === 'FILEMANAGER'){
  //     this.onGetFolderFiles();
  //   } else if(type == 'BULLETIN') {
  //     this.type = 'BULLETIN'
  //     this.onChangeLoad(this.type)
  //   } else if(type == 'CARRIERE') {
  //     this.type = 'CARRIERE'
  //     this.onChangeLoad(this.type)
  //   }
  // }

  // printerPlaignant(row): void {
  //   this.plaignantService.getPrinter("SHOW", this.userSession.uuid, row.uuid);
  // }
  // delete(item) {
  //   Swal.fire({
  //     title: "",
  //     text: "Voulez-vous vraiment supprimer cet enrégistrement ?",
  //     showCancelButton: true,
  //     showCloseButton: true,
  //     cancelButtonText: "Annuler",
  //     confirmButtonText: 'Supprimer <i class="fas fa-trash-alt"></i>',
  //     confirmButtonColor: "#d33"
  //   }).then(willDelete => {
  //     if (willDelete.dismiss) {
  //     } else {
  //       this.plaignantService.getDelete(item.uuid).subscribe((res: any) => {
  //         if (res.status === "success") {
  //           this.router.navigate(["/admin/plainte/plaignant/"]);
  //           Swal.fire(
  //             "",
  //             "La suppression a été éffectuée avec succès !",
  //             "success"
  //           );
  //         }
  //       });
  //     }
  //   });
  // }

  // modal(component, type, size, center, backdrop) {
  //   this.modalService
  //     .open(component, {
  //       ariaLabelledBy: type,
  //       size,
  //       centered: center,
  //       backdrop
  //     })
  //     .result.then(
  //       (result: any) => {
  //         if (result == "new") {
  //           this.plaignantService.getList().subscribe(
  //             res => (this.plaignants = res),
  //             error => {}
  //           );
  //         } else if (result === "SIGNATURE_ADD") {
  //           this.plaignant = null;
  //           this.onChangeLoad("PLAIGNANT");
  //         }
  //       },
  //       reason => {}
  //     );
  // }

  // back() {
  //   this._location.back();
  // }


  // editPlainte(item) {
  //   this.plainteService.edit = true;
  //   console.log(item);
  //   this.plainteService.setPlainte(item);
  //   this.modal(PlainteAddComponent, 'modal-basic-title', 'xl', true, 'static');
  // }
  // showPlainte(item) {
  //   this.plainteService.setPlainte(item)

  //   this.router.navigate(['/admin/plaintes/show/' + item.uuid])
  // }

  // qualifier(item) {
  //   this.modalService.dismissAll();
  //   this.plainteService.setPlainte(item);
  //   this.modal(QualificationAddComponent, 'modal-basic-title', 'xl', true, 'static');
  // }

  // printerPlainte(row): void {
  //   this.plainteService.getPrinter("SHOW", this.userSession.uuid, row.uuid);
  // }

  // deletePlainte(item) {
  //   Swal.fire({
  //     title: "",
  //     text: "Voulez-vous vraiment supprimer cet enrégistrement ?",
  //     showCancelButton: true,
  //     showCloseButton: true,
  //     cancelButtonText: "Annuler",
  //     confirmButtonText: '<i class="fas fa-trash-alt"></i> Supprimer',
  //     confirmButtonColor: "#d33"
  //   }).then(willDelete => {
  //     if (willDelete.dismiss) {
  //     } else {
  //       this.plainteService.getDelete(item.uuid).subscribe((res: any) => {
  //         if (res.status === "success") {
  //           const index = this.plaintes.findIndex(x => {
  //             return x.uuid === item.uuid;
  //           });
  //           if (index !== -1) {
  //             this.plaintes.splice(index, 1);
  //           }
  //           Swal.fire(
  //             "",
  //             "La suppression a été éffectuée avec succès !",
  //             "success"
  //           );
  //         }
  //       });
  //     }
  //   });
  // }
}
