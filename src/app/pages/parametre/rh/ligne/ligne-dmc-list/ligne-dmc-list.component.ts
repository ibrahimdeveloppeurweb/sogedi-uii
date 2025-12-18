import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FilterService } from '@service/filter.service';
import { ThemeOptions } from '@appRoot/theme-options';
import { environment } from '@env/environment';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { Ligne } from '@model/budget/ligne';
import { LigneService } from '@service/budget/ligne.service';
import { Globals } from '@theme/shared/utils/globals';
import { EmitterService } from '@appRoot/service/emitter.service';
import { LigneDmcAddComponent } from '../ligne-dmc-add/ligne-dmc-add.component';

@Component({
  selector: 'app-ligne-dmc-list',
  templateUrl: './ligne-dmc-list.component.html',
  styleUrls: ['./ligne-dmc-list.component.scss']
})
export class LigneDmcListComponent implements OnInit {
  
  @Input() filter: any;
  @Input() lignes:  Ligne[] = [];
  
  visible: boolean = false;

  env = environment.production;
  dtOptions: any = {};

  constructor(
    public router: Router,
    public globals: ThemeOptions,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private ligneService: LigneService,
    private filterService: FilterService
  ) {
    console.log(this.lignes)
    // this.ligneService.getList('DMC').subscribe((res) => {
    //   console.log(res)
    //   if (res) {
    //     this.lignes = res
    //   }
    // })
  }

  ngOnInit() {
    this.dtOptions = Globals.dataTable;
  }

  onFilter($event) {

  }

  onSubStringLongName(str): any {
    if (str !== null) {
      if (str.length > 28) {
        return str.substring(0, 28) + ' ...';
      } else {
        return str;
      }
    } else {
      return '';
    }
  }

  add() {
    this.modalService.dismissAll();
    this.ligneService.edit = false;
    this.modal(LigneDmcAddComponent, 'modal-basic-title', 'lg', true, 'static');
  }

  showLigne(item) {}

  editLigne(item) {
    this.modalService.dismissAll();
    this.ligneService.edit = true;
    this.ligneService.setLigne(item);
    this.modal(LigneDmcAddComponent, 'modal-basic-title', 'lg', true, 'static');
  }

  delete(item) {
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
        this.ligneService.getDelete(item.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            const index = this.lignes.findIndex((x) => {
              return x.uuid === item.uuid;
            });
            if (index !== -1) {
              this.lignes.splice(index, 1);
            }
            Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
          }
        });
      }
    });
  }

  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      windowClass: style,
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
      if(result === 'new') {
        this.ligneService.getList('DMC').subscribe(res => { return this.lignes = res; }, error => {});
      }
    }, (reason) => {});
  }
}
