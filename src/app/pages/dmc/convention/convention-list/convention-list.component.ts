import { Router } from '@angular/router';
import { environment } from '@env/environment';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { Convention } from '@core/models/dmc/convention';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
// import { Globals } from '@core/theme/shared/utils/globals';
// import { ThemeOptions } from '@appRoot/theme-options';
import { FilterService } from '@core/services/other/filter.service';
import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { EmitterService } from '@core/services/extra/emitter.service';
import { AvenantService } from '@core/services/sap-mod/avenant.service';
import { ConventionService } from '@core/services/dmc/convention.service';
import { AvenantAddComponent } from '@pages/dmc/marche/contrat/avenant/avenant-add/avenant-add.component';
import { ConventionAddComponent } from '../convention-add/convention-add.component';

import * as moment from 'moment';
import 'moment/locale/fr';
import { DxDataGridComponent } from 'devextreme-angular';
import { locale, loadMessages } from "devextreme/localization";

@Component({
  selector: 'app-convention-list',
  templateUrl: './convention-list.component.html',
  styleUrls: ['./convention-list.component.scss']
})
export class ConventionListComponent implements OnInit {
  filter: any;
  totalMontant = 0;
  dtOptions: any = {};
  @Input() widget: any;
  // userSession = Globals.user;
  env = environment.production;
  @Input() export: boolean = false;
  @Input() action: boolean = false;
  @Input() conventions: Convention[];
  etatRow = [];
  categorieRow = [];
  autreTitle = 'Type';
  visible: boolean = false;
  type: string = 'CONVENTION';
  typeRow = [
    { label: 'CONVENTION', value: 'CONVENTION' }
  ];
  
  // Instance
  @ViewChild(DxDataGridComponent, { static: false }) dataGrid: DxDataGridComponent;
  constructor(
    public router: Router,
    // public globals: ThemeOptions,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private filterService: FilterService,
    private avenantService: AvenantService,
    private conventionService: ConventionService,
  ) {
    // this.conventionService.getList().subscribe( res => {
    //   this.conventions = res;
    // })
  }

  ngOnInit() {
    // this.dtOptions = Globals.dataTable;
    this.onCalcul()
  }

  onCalcul() {
    this.emitter.event.subscribe((data) => {
      if (data.action === 'CONVENTION_ADD') {
        this.appendToList(data.payload);
      }
      if (data.action === 'CONVENTION_UPDATED') {
        this.update(data.payload);
      }
    });

  }
  appendToList(row): void {
    this.conventions.unshift(row);
  }
  update(row): void {
    const index = this.conventions.findIndex((x:any) => x.list.uuid === row.list.uuid);
    if (index !== -1) {
      this.conventions[index] = row;
    }
  }
  onFilter($event) {
    this.filterService.type = this.type;
    this.filter = null;
    this.conventions = [];
    this.filterService.search($event, 'sapmod/convention', null).subscribe(
      res => {
        this.filter = this.filterService.filter
        if(this.type === 'CONVENTION'){
          this.conventions = res.data;
          return this.conventions;
        }
    }, err => { })
  }
  onChangeLoad($event) {
    this.type = $event;;
    if($event === 'CONVENTION'){
      this.conventions = [];
      this.etatRow = [
        {label: 'EN ATTENTE', value: 'ATTENTE'},
        {label: 'VALIDE', value: 'VALIDE'},
        {label: 'EN COURS', value: 'EN COURS'},
        {label: 'REJETE', value: 'REJETE'},
        {label: 'REVISION', value: 'REVISION'},
        {label: 'TERMINER', value: 'TERMINER'}
      ];
      this.categorieRow = [
        { value: "FORFAIT", label: "Convention remunerer au forfais"},
      ];
      this.visible = false;
      // this.conventionService.getList().subscribe((res) => {
      //   this.conventions = res; }, error => {}
      // );
    }
  }
  onPrinter() {
    // this.conventionService.getPrinter('LISTE', this.userSession.uuid, this.filter);
  }
  onExport() {
    // this.conventionService.getExport(this.userSession.uuid, this.filter);
  }
  add() {
    this.modalService.dismissAll();
    this.conventionService.edit = false;
    this.modal(ConventionAddComponent, 'modal-basic-title', 'xl', true, 'static', 'md-full-screen');
  }
  show(row) {
    this.conventionService.setConvention(row);
    this.router.navigate(['/admin/dmc/convention/show/' + row.uuid]);
  }
  edit(row) {
    this.conventionService.setConvention(row);
    this.conventionService.edit = true;
    this.modal(ConventionAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  send(uuid) {
    const data = {"uuid": uuid}
    Swal.fire({
      title: 'Envoyer en validation le programme',
      text: 'Vous êtes sur le point d\'Envoyer en validation le programme',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: 'Confirmer <i class="fas fa-check"></i>',
      confirmButtonColor: '#1bc943',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        this.conventionService.send(data).subscribe((res: any) => {
          if (res.status === 'success') {
            const index = this.conventions.findIndex((x:any) => {
              return x.list.uuid === uuid;
            });
            if (index !== -1) {
              this.conventions[index] = res.data;
            }
            Swal.fire('', "L'envoyer en validation du programme'a été éffectuée avec succès !", 'success');
          }
        });
      }
    });
  }
  addAvenant(row) {
    this.modalService.dismissAll();
    this.avenantService.edit = false;
    this.conventionService.setConvention(row);
    this.modal(AvenantAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  print(convention) {
    // this.conventionService.getPrinter('SHOW', this.userSession.uuid, convention.uuid);
  }
  delete(convention) {
    // Swal.fire({
    //   title: '',
    //   text: 'Voulez-vous vraiment supprimer cet enrégistrement ?',
    //   showCancelButton: true,
    //   showCloseButton: true,
    //   cancelButtonText: 'Annuler',
    //   confirmButtonText: 'Supprimer <i class="fas fa-trash-alt"></i>',
    //   confirmButtonColor: '#d33',
    // }).then((willDelete) => {
    //   if (willDelete.dismiss) {
    //   } else {
    //     this.conventionService.getDelete(convention.uuid).subscribe((res: any) => {
    //       if (res.status === 'success') {
    //         const index = this.conventions.findIndex((x) => {
    //           return x.uuid === convention.uuid;
    //         });
    //         if (index !== -1) {
    //           this.conventions.splice(index, 1);
    //         }
    //         Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
    //       }
    //     });
    //   }
    // });
  }
  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      windowClass: style,
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
      if(result === 'new-convention') {
        // this.conventionService.getList().subscribe( res => {
        //   this.conventions = res;
        // })
      }
    }, (reason) => {});
  }

}
