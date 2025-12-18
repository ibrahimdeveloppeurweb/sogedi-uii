import { Router } from '@angular/router';
import { Marche } from '@core/models/dmc/marche';
import Swal from 'sweetalert2/dist/sweetalert2.js';
// import { Globals } from '@theme/shared/utils/globals';
import { NgxPermissionsService } from 'ngx-permissions';
import { Component, Input, OnInit } from '@angular/core';
import { Soumission } from '@core/models/dmc/soumission';
import { MarcheService } from '@core/services/dmc/marche.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FilterService } from '@core/services/other/filter.service';
import { SoumissionService } from '@core/services/dmc/soumission.service';
import { SoumissionAddComponent } from '../soumission-add/soumission-add.component';
import { SoumissionShowComponent } from '../soumission-show/soumission-show.component';
import { FournisseurService } from '@core/services/tiers/fournisseur.service';

@Component({
  selector: 'app-soumission-list',
  templateUrl: './soumission-list.component.html',
  styleUrls: ['./soumission-list.component.scss']
})
export class SoumissionListComponent implements OnInit {
  filter: any;
  etatRow = [];
  categorieRow = [];
  autreTitle = 'Type';
  dtOptions: any = {};
  @Input() marche: Marche;
  visible: boolean = false;
  @Input() displayPageTitle;
  type: string = 'SOUMISSIONNAIRES';
  @Input() soumissions: Soumission[] = [];
  typeRow = [
    { label: 'SOUMISSIONNAIRES', value: 'SOUMISSIONNAIRES' }
  ];
  // userSession = Globals.user;

  constructor(
    public router: Router,
    public modale: NgbActiveModal,
    private modalService: NgbModal,
    private filterService: FilterService,
    private marcheService: MarcheService,
    private soumissionService: SoumissionService,
    private permissionsService: NgxPermissionsService
  ) {
    const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
    this.permissionsService.loadPermissions(permission);
    console.log(this.displayPageTitle === true)
    if(this.displayPageTitle === true) {
      // this.soumissionService.getList().subscribe( res => {
      //   this.soumissions = res
      // })
    }
  }

  ngOnInit(): void {
    // this.dtOptions = Globals.dataTable;
  }
  onFilter($event) {
    this.filterService.type = this.type;
    this.filter = null;
    this.soumissions = [];
    this.filterService.search($event, 'dmc/marche', null).subscribe(
      res => {
        this.filter = this.filterService.filter
        if(this.type === 'SOUMISSIONNAIRES'){
          this.soumissions = res.data;
          return this.soumissions;
        }
    }, err => { })
  }
  onChangeLoad($event) {
    this.type = $event;
    this.soumissionService.getListSoumissionnaires(this.marche.uuid).subscribe((res) => {
      if (res) {
        this.soumissions = res
      } else {
        this.soumissions = []
      }
    })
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
  onReturnLibelle(value) {
    if (value === 'FOURNISSEUR') {
      return 'Fournisseur'
    } else if (value === 'PRESTATAIRE') {
      return 'Prestataire'
    } else if (value === 'FOURNISSEUR_PRESTATAIRE') {
      return 'Fournisseur & Prestataire'
    } else if (value === 'BUREAU_ETUDE') {
      return 'Bureau d\'études'
    } else if (value === 'MISSION_CONTROLE') {
      return 'Mission de contrôles'
    } else if (value === 'ENTREPRISE_TRAVAUX') {
      return 'Entreprise de travaux'
    } else {
      return 'N/A'
    }
  }
  addSoumission() {
    this.soumissionService.edit = false
    this.marcheService.setMarche(this.marche)
    this.modal(SoumissionAddComponent, 'modal-basic-title', 'xl', true, 'static', 'md-full-screen');
  }
  editSoumission(item) {
    this.soumissionService.edit = true
    this.soumissionService.setSoumission(item)
    this.marcheService.setMarche(this.marche)
    this.modal(SoumissionAddComponent, 'modal-basic-title', 'xl', true, 'static', 'md-full-screen');
  }
  showSoumission(item) {
    this.modalService.dismissAll();
    this.soumissionService.setSoumission(item);
    this.modal(SoumissionShowComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  deleteSoumission(item) {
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
        // this.soumissionService.getDelete(item.uuid).subscribe((res: any) => {
        //   if (res.status === 'success') {
        //     const index = this.soumissions.findIndex(x => x.id === item.id);
        //     if (index !== -1) { this.soumissions.splice(index, 1); }
        //     Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
        //   }
        // });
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
    }).result.then((result: any) => {}, (reason) => {});
  }

  generateBordereau(item){
    // this.soumissionService.generateBordereau('SHOW', this.userSession.uuid, item.uuid);
  }
}
