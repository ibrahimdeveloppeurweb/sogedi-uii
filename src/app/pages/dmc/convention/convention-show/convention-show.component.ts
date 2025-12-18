import { ActivatedRoute, Router } from '@angular/router';
import { Component, Input, OnInit, ViewChild } from '@angular/core';

import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';

import { Avenant } from '@core/models/sap-mod/avenant';
import { Convention } from '@core/models/dmc/convention';
import { Attachement } from '@core/models/sap-mod/attachement';
import { FacturationMod } from '@core/models/sap-mod/facturation-mod';
import { AvenantService } from '@core/services/sap-mod/avenant.service';
import { ConventionService } from '@core/services/dmc/convention.service';
import { AttachementService } from '@core/services/sap-mod/attachement.service';
import { FacturationModService } from '@core/services/sap-mod/facturation-mod.service';
import { ConventionAddComponent } from '../convention-add/convention-add.component';

import { AvenantAddComponent } from '@pages/sap-mod/avenant/avenant-add/avenant-add.component';
import { AvenantShowComponent } from '@pages/sap-mod/avenant/avenant-show/avenant-show.component';
import { AttachementAddComponent } from '@pages/sap-mod/attachement/attachement-add/attachement-add.component';
import { AttachementShowComponent } from '@pages/sap-mod/attachement/attachement-show/attachement-show.component';
import { FacturationModAddComponent } from '@pages/sap-mod/facturation-mod/facturation-mod-add/facturation-mod-add.component';
import { FacturationModShowComponent } from '@pages/sap-mod/facturation-mod/facturation-mod-show/facturation-mod-show.component';
// import { Globals } from '@theme/shared/utils/globals';
import { environment } from '@env/environment';
import { FilterService } from '@core/services/other/filter.service';
import { Location } from '@angular/common';
import { DqeService } from '@core/services/sap-mod/dqe.service';
import { Dqe } from '@core/models/sap-mod/dqe';
import { ProjetService } from '@core/services/projet/projet.service';
import { DqeAddComponent } from '@pages/sap-mod/dqe/dqe/dqe-add/dqe-add.component';
// import { ETAT_PROJET, NATURE_TRAVAUX, TYPE_PROJET } from '@core/utils/functions';
import { DxDataGridComponent } from 'devextreme-angular';
import * as moment from 'moment';
import 'moment/locale/fr';
//@ts-ignore
import fr from "devextreme/localization/messages/fr.json";

@Component({
  selector: 'app-convention-show',
  templateUrl: './convention-show.component.html',
  styleUrls: ['./convention-show.component.scss']
})
export class ConventionShowComponent implements OnInit {
  viewFilter = false;
  title: string = "";
  filter: any;
  convention: any;
  attachements: Attachement[];
  avenants: Avenant[];
  factures: any[] =[];
  dqes: Dqe[] =[];
  lots: any[] =[];
  totalPayer = 0;
  pourcentage = 0;
  totalMontant = 0;
  totalRestant = 0;
  // userSession = Globals.user;
  totalMontantFacture = 0;
  dtOptions: any = {};
  type: string = 'AVENANT'
  visible: boolean = false;
  etatTitle: string = ""
  categorieTitle: string = ""
  userTitle: string = "Crée par"
  nameTitle: string = "Nom / Raison sociale"
  etatRow = []
  projets: any[] = []
  categorieRow = [];
  typeRow = [
    { label: 'CONVENTION', value: 'CONVENTION' },
    { label: 'AVENANT', value: 'AVENANT' },
    { label: 'LOT', value: 'LOT' },
    { label: 'ATTACHEMENT MOD', value: 'ATTACHEMENT' },
    { label: 'FACTURE MOD', value: 'FACTURE' },
    { label: 'DQE MOD', value: 'DQE' }
  ];
  typeDefault = 'CONVENTION';
  public url = environment.publicUrl;
  // TYPE_PROJET = TYPE_PROJET;
  // NATURE_TRAVAUX = NATURE_TRAVAUX;
  // ETAT_PROJET = ETAT_PROJET;

  // Instance
  @ViewChild(DxDataGridComponent, { static: false }) dataGrid: DxDataGridComponent;

  constructor(
    public router: Router,
    public modale: NgbActiveModal,
    private route: ActivatedRoute,
    private modalService: NgbModal,
    private dqeService: DqeService,
    private projetService: ProjetService,
    private filterService: FilterService,
    private avenantService: AvenantService,
    private conventionService: ConventionService,
    private attachementService: AttachementService,
    private facturationService: FacturationModService,
    public _location: Location
  ) {
    this.onChangeLoad(this.typeDefault)
  }

  ngOnInit() {
    // this.dtOptions = Globals.dataTable;
  }

  onFilter($event) {
    this.filterService.type = this.type;
    this.filter = null
    this.avenants = []
    this.lots = []
    this.attachements = []
    this.factures = []
    this.filterService.search($event, 'rh/sapmod', this.route.snapshot.params['id']).subscribe(
      res => {
        this.filter = this.filterService.filter
        if(this.type === 'AVENANT'){
          this.avenants = res.data;
          return this.avenants;
        } else if(this.type === 'LOT'){
          this.lots = res.data;
          return this.lots;
        } else if(this.type === 'ATTACHEMENT'){
          this.attachements = res.data;
          return this.attachements;
        }  else if(this.type === 'FACTURE'){
          this.factures = res.data;
          return this.factures;
        }  else if(this.type === 'DQE'){
          this.dqes = res.data;
          return this.dqes;
        }
    }, err => { })
  }
  onChangeLoad(type): void {
    if(type === 'CONVENTION'){
      if(!this.convention) {
        // this.conventionService.getSingle(this.route.snapshot.params['id']).subscribe((res: any) => {
        //   if (res) {
        //     if(res.dqe){
        //       this.dqes = []
        //       this.dqes.push(res.dqe)
        //     }
        //     return this.convention = res;
          // }
        // });
      }
    }
    // else if(type === 'AVENANT'){
    //   this.typeDefault = 'AVENANT';
    //   this.typeRow = [{ label: 'AVENANT', value: 'AVENANT' }]
    //   this.avenantService.getList(this.route.snapshot.params.id).subscribe((res: any) => {
    //     if (res) { return this.avenants = res }
    //   });
    // }
    else if (type === 'LOT'){
      this.typeRow = [{ label: 'LOT', value: 'LOT' }];
      this.typeDefault = 'LOT';
      // this.projetService.getList(null, null, null, null, null, this.route.snapshot.params['id']).subscribe((res: any) => {
      //   if (res) { return this.projets = res }
      // });
    } else if (type === 'ATTACHEMENT'){
      this.typeRow = [{ label: 'ATTACHEMENT MOD', value: 'ATTACHEMENT' }];
      this.typeDefault = 'ATTACHEMENT';
      // this.attachementService.getList(this.route.snapshot.params['id']).subscribe((res: any) => {
      //   if (res) { return this.attachements = res }
      // });
    } else if (type === 'FACTURE'){
      this.typeRow = [{ label: 'FACTURE MOD', value: 'FACTURE' }];
      this.typeDefault = 'FACTURE';
      this.factures = this.facturationService.getFacturaList();
    } else if (type === 'DQE'){
      this.typeRow = [{ label: 'DQE MOD', value: 'FACTURE' }];
      this.typeDefault = 'DQE';
      // this.dqeService.getList(this.route.snapshot.params['id']).subscribe((res: any) => {
      //   if (res) { return this.dqes = res }
      // });
      // if(this.convention.dqe){
      //   this.dqes = []
      //   this.dqes.push(this.convention.dqe)
      // }
    }
  }
  onViewFilter(bool, type?) {
    this.viewFilter = bool;
    if(type == 'CONVENTION') {
      this.type = 'CONVENTION'
      this.onChangeLoad(this.type)
    }
    // else if(type == 'AVENANT') {
    //   this.type = 'AVENANT'
    //   this.onChangeLoad(this.type)
    // }
     else if(type == 'LOT') {
      this.type = 'LOT'
      this.onChangeLoad(this.type)
    } else if(type == 'ATTACHEMENT') {
      this.type = 'ATTACHEMENT'
      this.onChangeLoad(this.type)
    } else if(type == 'FACTURE') {
      this.type = 'FACTURE'
      this.onChangeLoad(this.type)
    } else if(type == 'DQE') {
      this.type = 'DQE'
      this.onChangeLoad(this.type)
    }
  }
  showProjet(row) {
    this.projetService.setProjet(row);
    this.router.navigate(['/admin/projet/lot-execution/show/' + row.uuid]);
  }
  edit(row) {
    this.conventionService.setConvention(row);
    this.conventionService.edit = true;
    this.modal(ConventionAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  print(convention) {}
  delete(convention) {}
  getLots(){
    return []
  }
  addDqe(item){
    this.modalService.dismissAll();
    this.conventionService.setConvention(item);
    this.modal(DqeAddComponent, 'modal-basic-title', 'md', true, 'static');
  }
  editDq(item) {
    this.router.navigate(['/outils/gantt/sapmod/' + item.uuid + '/DQ' + '/EDIT']);
  }
  showDqe(item) {
    this.router.navigate(['/outils/gantt/sapmod/' + item.uuid + '/DQE' + '/SHOW']);
  }
  sendToRevision(item) {
    let title = 'Êtes-vous sur d\'envoyer ce dévis quantitatif estimatif en révision ?'
    Swal.fire({
      title: '',
      text: title,
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="fas fa-paper-plane"></i> Envoyer',
      confirmButtonColor: '#1bc943',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        const data = { uuid: item.uuid };
        // this.dqeService.revision(data).subscribe((res: any) => {
        //   if (res.status === 'success') {
        //     Swal.fire('', 'L\'envoi à la révision a été éffectuée avec succès !', 'success');
        //     this.dqeService.getList().subscribe((res) => {
        //       console.log(res)
        //       this.dqe = res
        //     }, error => {});
        //   }
        // });
      }
    });
  }
  sendToValidate(item) {
    let title = 'Êtes-vous sur d\'envoyer ce dévis quantitatif estimatif en validation ?'
    Swal.fire({
      title: '',
      text: title,
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="fas fa-paper-plane"></i> Envoyer',
      confirmButtonColor: '#1bc943',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        const data = { uuid: item.uuid };
        this.dqeService.send(data).subscribe((res: any) => {
          if (res.status === 'success') {
            Swal.fire('', 'L\'envoi à en validation a été éffectuée avec succès !', 'success');
            this.dqes = []
            this.dqes.push(res)
          }
        });
      }
    });
  }

  editDqe(row) {
    this.dqeService.setDqe(row);
    this.dqeService.edit = true;
    this.modal(DqeAddComponent, 'modal-basic-title', 'xl', true, 'static', 'md-full-screen');
  }
  printDqe(dqe) {
    // this.dqeService.getPrinter('SHOW', this.userSession.uuid, dqe.uuid);
  }
  deleteDqe(dqe) {
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment supprimer cet enrégistrement ?',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: 'Supprimer <i class="fas fa-trash-alt"></i>',
      confirmButtonColor: '#d33',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        // this.dqeService.getDelete(dqe.uuid).subscribe((res: any) => {
        //   if (res.status === 'success') {
        //     const index = this.dqes.findIndex((x) => {
        //       return x.uuid === dqe.uuid;
        //     });
        //     if (index !== -1) {
        //       this.dqes.splice(index, 1);
        //     }
        //     Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
        //   }
        // });
      }
    });
  }

  //OPTIONNEL: Possibilité de suppression après dynamisation
  onCalcul() {
    this.factures.forEach(item => {
      this.totalMontantFacture += item.montant;
      this.totalPayer += item.payer;
      this.totalRestant += item.restant;
    });
    this.avenants.forEach(item => {
      this.totalMontant += item.montant;
    });
  }

  // FACTURATION
  showFacturation(row) {
    this.facturationService.setFacturation(row);
    this.modal(FacturationModShowComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  editFacturation(row) {
    this.facturationService.setFacturation(row);
    this.facturationService.edit = true;
    this.modal(FacturationModAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  printFacturation(facturation) {}
  deleteFacturation(facturation) {
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment supprimer cet enrégistrement ?',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: 'Supprimer <i class="fas fa-trash-alt"></i>',
      confirmButtonColor: '#d33',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        // this.facturationService.getDelete(facturation.uuid).subscribe((res: any) => {
        //   if (res.status === 'success') {
        //     const index = this.factures.findIndex((x) => {
        //       return x.uuid === facturation.uuid;
        //     });
        //     if (index !== -1) {
        //       this.factures.splice(index, 1);
        //     }
        //     Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
        //   }
        // });
      }
    });
  }

  // ATTACHEMENT
  sendAttachement(item) {
    let title = 'Êtes-vous sur d\'envoyer cet attachement en validation ?'
    Swal.fire({
      title: '',
      text: title,
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="fas fa-paper-plane"></i> Envoyer',
      confirmButtonColor: '#1bc943',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        const data = { uuid: item.uuid };
        this.attachementService.send(data).subscribe((res: any) => {
          if (res.status === 'success') {
            Swal.fire('', 'L\'envoi à en validation a été éffectuée avec succès !', 'success');
            // this.dqes = []
            // this.dqes.push(res)
          }
        });
      }
    });
  }
  showAttachement(row) {
    this.attachementService.setAttachement(row);
    this.modal(AttachementShowComponent, 'modal-basic-title', 'xl', true, 'static', 'md-full-screen');
  }
  addAttachement(row) {
    this.router.navigate(['/outils/gantt/sapmod/attachement/' + null + '/' + this.convention.uuid + '/ADD']);
  }
  editAttachement(row) {
    this.router.navigate(['/outils/gantt/sapmod/attachement/' + row.uuid + '/' + this.convention.uuid + '/ADD']);
  }
  printAttachement(attachement) {}
  deleteAttachement(attachement) {
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment supprimer cet enrégistrement ?',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: 'Supprimer <i class="fas fa-trash-alt"></i>',
      confirmButtonColor: '#d33',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        // this.attachementService.getDelete(attachement.uuid).subscribe((res: any) => {
        //   if (res.status === 'success') {
        //     const index = this.attachements.findIndex((x) => {
        //       return x.uuid === attachement.uuid;
        //     });
        //     if (index !== -1) {
        //       this.attachements.splice(index, 1);
        //     }
        //     Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
        //   }
        // });
      }
    });
  }

  // AVENAT
  showAvenant(row) {
    this.avenantService.setAvenant(row);
    this.modal(AvenantShowComponent, 'modal-basic-title', 'lg', true, 'static');
  }
  editAvenant(row) {
    this.avenantService.setAvenant(row);
    this.conventionService.setConvention(this.convention);
    this.avenantService.edit = true;
    this.modal(AvenantAddComponent, 'modal-basic-title', 'lg', true, 'static');
  }
  printAvenant(avenant) {}
  deleteAvenant(avenant) {
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment supprimer cet enrégistrement ?',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: 'Supprimer <i class="fas fa-trash-alt"></i>',
      confirmButtonColor: '#d33',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        // this.avenantService.getDelete(avenant.uuid).subscribe((res: any) => {
        //   if (res.status === 'success') {
        //     const index = this.avenants.findIndex((x) => {
        //       return x.uuid === avenant.uuid;
        //     });
        //     if (index !== -1) {
        //       this.avenants.splice(index, 1);
        //     }
        //     Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
        //   }
        // });
      }
    });
  }
  //FIN OPTIONNEL

  // back(){ this.router.navigate(['/admin/sap-mod/']) }

  back(){
    this._location.back()
  }


  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      windowClass: style,
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {}, (reason) => {});
  }

}
