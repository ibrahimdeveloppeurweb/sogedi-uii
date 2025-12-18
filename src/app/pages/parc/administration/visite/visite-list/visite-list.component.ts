import { Component, Input, OnInit } from '@angular/core';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { EmitterService } from '@core/services/extra/emitter.service';
import { VisiteService } from '@core/services/parc-auto/visite.service';
// import { Globals } from '@shared/utils/globals';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { VisiteAddComponent } from '../visite-add/visite-add.component';
// import { VisiteShowComponent } from '../visite-show/visite-show.component';
import { NgxPermissionsService } from 'ngx-permissions';
import { Visite } from '@core/models/parc-auto/visite';
import { GlobalComponent } from 'src/app/global-component';
import { UntypedFormGroup } from '@angular/forms';
import { Subscription } from 'rxjs';
import { DatePipe } from '@angular/common';
import { VisiteShowComponent } from '../visite-show/visite-show.component';
import { Globals } from '@core/helpers/globals';

@Component({
  selector: 'app-visite-list',
  templateUrl: './visite-list.component.html',
  styleUrls: ['./visite-list.component.scss'],
  providers: [DatePipe]
})
export class VisiteListComponent implements OnInit {

  @Input() visites: Visite[] = [];
  @Input() total = 0;
  dtOptions: any = {};
  filterForm!: UntypedFormGroup;
  breadCrumbItems!: Array<{}>;
  unsubscribe: Subscription[] = [];
  columns: any[] = [];
  selectedRowKeys: any[] = [];
  selectedRowsData: any[] = [];
  isLoading: boolean = false;
  counts = GlobalComponent.counts;
  theming = GlobalComponent.theming;
  filterCollapsed: boolean = false;
  currentUser=Globals.user;

  constructor(
    private modalService: NgbModal,
    private emitter: EmitterService,
    private datePipe: DatePipe,
    private visiteService: VisiteService,
    private permissionsService: NgxPermissionsService,
  ) {
    const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
    this.permissionsService.loadPermissions(permission);
  }
  ngOnInit() {
    // this.dtOptions = Globals.dataTable;
    this.emitter.event.subscribe((data) => {
      if (data.action === 'VISITE_ADD') {
        this.appendToList(data.payload);
      }
      if (data.action === 'VISITE_UPDATED') {
        this.update(data.payload);
      }
    });
    this.getVisites();
    this.getColumns();
  }
  appendToList(row): void {
    this.visites.unshift(row);
  }
  update(row): void {
    // const index = this.visites.findIndex(x => x.uuid === row.uuid);
    // if (index !== -1) {
    //   this.visites[index] = row;
    // }
  }
  showVisite(row) {
    this.visiteService.setVisite(row)
    this.modal(VisiteShowComponent, 'modal-basic-title', 'xl', true, 'static')
  }
  editVisite(visite: Visite) {
    // Pour récupérer les données du formulaire pour modification, 
    // il faut passer l'objet à modifier (ici 'visite') au composant du modal via 'modalRefData'.
    const modalRef = this.modalService.open(VisiteAddComponent, {
      size: 'xl', centered: true, backdrop: 'static', animation: true
    });
    modalRef.componentInstance.modalRefData = { edit: true, visite: visite };
    modalRef.result.then((result: any) => {
      // Ici, vous pouvez rafraîchir la liste ou traiter le résultat si besoin
      if (result === 'Success') {
        this.getVisites();
      }
    }, (reason) => {});
  }
  printerVisite(row): void {
    // this.visiteService.getPrinter('SHOW', this.userSession.uuid, row.uuid);
  }
//   delete(item?) {
//     Swal.fire({
//       title: '',
//       text: 'Voulez-vous vraiment supprimer cet enrégistrement ?',
//       type: 'warning',
//       showCancelButton: true,
//       showCloseButton: true,
//       cancelButtonText: 'Annuler',
//       confirmButtonText: 'Supprimer <i class="fas fa-trash-alt"></i>',
//       confirmButtonColor: '#d33',
//     }).then((willDelete) => {
//       if (willDelete.dismiss) {
//       } else {
//         this.visiteService.getDelete(item.uuid).subscribe((res: any) => {
//           if (res.status === 'success') {
//             const index = this.visites.findIndex(x => x.id === item.id);
//             if (index !== -1) { this.visites.splice(index, 1); }
//             Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
//           }
//         });
//       }
//     });
//   }
//   modal(component, type, size, center, backdrop) {
//     this.modalService.open(component, {
//       ariaLabelledBy: type,
//       size: size,
//       centered: center,
//       backdrop: backdrop
//     }).result.then((result: any) => {
//       if (result == 'new') {
//         this.visiteService.getList().subscribe(res => { return this.visites = res; }, error => { });
//       }
//     }, (reason) => { });
//   }
onPrinterList() {}

onExport() {
  this.visiteService.export(this.currentUser.uuid, this.selectedRowsData);
}

onImport() {
  this.visiteService.import(this.currentUser.uuid);
}

onGenerateImportModel() {
  this.visiteService.getGenerer();
}

onPrinter() {
  this.visiteService.printer('LISTE', this.currentUser.uuid, this.filterForm.getRawValue());
}

// onAdd() {}

onResetFilterForm() {}

onFilter() {}

handleSelectionChange(event: any) {
    this.selectedRowKeys = event.selectedRowKeys; 
    this.selectedRowsData = event.selectedRowsData; 
}

getVisites(){
    this.visiteService.index().subscribe((res:any) => {
        this.visites = res;
        console.log("data visite:",this.visites);
    })
}

getColumns() {
    return this.columns = [
        { name: 'code', dataField: 'code', caption: "Code", datatype: 'string', alignment: "left" },
        { name: 'numero', dataField: 'numero', caption: "N° de la carte de visite", datatype: 'string', alignment: "left" },
        // Pour afficher à la fois l'immatriculation et le détail du véhicule dans une seule colonne,
        // il faut utiliser une fonction pour concaténer les deux champs.
        {
            name: 'vehicule',
            dataField: 'vehicule',
            caption: "Véhicule",
            datatype: 'string',
            alignment: "left",
            calculateCellValue: (row: any) => {
                // On vérifie que vehicule existe avant d'accéder à ses propriétés
                return row.vehicule
                    ? `${row.vehicule.immatriculation || ''} ${row.vehicule.detail || ''}`.trim()
                    : '';
            }
        },
        { name: 'tiers', dataField: 'tiers.nom', caption: "Réaliser par", datatype: 'string', alignment: "left" },
        {   name: 'dateRen', 
            dataField: 'dateRen',
            caption: "A rénouveler le", 
            datatype: 'string', 
            alignment: "left",
            calculateCellValue: (row: any) =>
            row.dateRen ? this.datePipe.transform(row.dateRen, "d MMMM y 'à' h:mm:ss", '', 'fr-FR') : '—'
         },
        { 
            name: 'montant',
            dataField: 'facture.montant',
            caption: "Montant",
            datatype: 'number',
            alignment: "left",
            calculateCellValue: (row: any) => {
                return row.facture && row.facture.montant
                    ? `${row.facture.montant.toLocaleString()} XOF`
                    : '0 XOF';
            }
        },
        {   
            name: 'etat',
            dataField: 'etat',
            caption: "Statut",
            datatype: 'string',
            alignment: "left",
            cellTemplate: (cellElement, cellInfo) => {
                const etat = cellInfo.data.etat;
                let badgeClass = '';
                if (etat === 'ACTIF') {
                    badgeClass = 'badge bg-success text-success';
                } else if (etat === 'INACTIF') {
                    badgeClass = 'badge bg-Warning text-Warning';
                } else {
                    badgeClass = 'badge bg-danger';
                }
                cellElement.innerHTML = `<span class="${badgeClass}">${etat || ''}</span>`;
            }
        }
        // { 
        //   dataField: 'libelle', 
        //   caption: "Libellé", 
        //   datatype: 'string', 
        //   alignment: "left" 
        // },
        // {
        //   dataField: 'creation',
        //   caption: "Crée le",
        //   datatype: 'string',
        //   alignment: "left",
        //   calculateCellValue: (row: any) =>
        //     row.createdAt ? `${row.createdAt} ` : '—' 
        // }
    ]
    }
    /**
     * Open modal
     * @param content modal content
     */
    onAdd() {
        this.openModal(VisiteAddComponent, 'xl', true, 'static', false, false, '',  {
        edit: true,
        });
    }

    edit(row) {
        this.openModal(VisiteAddComponent, 'lg', true, 'static', false, false, '',  {
        edit: true,
        categorie: row,
        categorieP: row.categories
    });
      // const modalRef = this.modalService.open(VisiteAddComponent, {
      //   size: 'xl', centered: true, backdrop: 'static', animation: true
      // })
      // modalRef.componentInstance.modalRefData = { edit:true, visite: visite }
      // modalRef.result.then((result: any) => {})
    }
    showPlaignant(row) {
    // this.router.navigate(["/admin/plaintes/plaignant/show/" + row.uuid]);
    }

    onDelete(visites: Visite) {
    const swalWithBootstrapButtons = Swal.mixin({
        customClass: { confirmButton: "btn btn-danger ms-2", cancelButton: "btn btn-light" },
        buttonsStyling: false
    });
    swalWithBootstrapButtons.fire({
        title: "Enregistrement",
        text: "Voulez-vous supprimer cet enregistrement ?",
        icon: "question",
        showCancelButton: true,
        confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
        cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
        reverseButtons: true
    }).then((result) => {
        if (result.isConfirmed) {
        const deletion = this.visiteService.delete(visites.uuid).subscribe((res) => {
            if (res['status'] === 'success') {
            this.getVisites()
            }
        })
        this.unsubscribe.push(deletion);
        } else if (result.dismiss === Swal.DismissReason.cancel) {}
    });

    }

    openModal(
    content:any, size?: 'sm' | 'md' | 'lg' | 'xl' | string, 
    centered:boolean=true, 
    backdrop?:boolean | 'static', 
    fullscreen?:boolean, 
    scrollable?:boolean,
    windowClass?:string,  
    datas?: any
    ) {
    const modalRef = this.modalService?.open(
        content, 
        {
        ariaLabelledBy:'modal-basic', 
        size:size, centered:centered, 
        backdrop: backdrop, 
        windowClass:windowClass, 
        fullscreen:fullscreen, 
        scrollable:scrollable, 
        animation: true
        }
    );

    modalRef.componentInstance.modalRefData = datas;
    modalRef.result.then((result: any) => {
        if(result === 'Success') {
        this.getVisites();
        }
    }, (reason) => {});
    }

    modal(component, type, size, center, backdrop) {
      this.modalService.open(component, {
        ariaLabelledBy: type,
        size: size,
        centered: center,
        backdrop: backdrop
      }).result.then((result: any) => {
        if (result == 'new') {
          this.visiteService.index().subscribe(res => { return this.visites = res; }, error => { });
        }
      }, (reason) => { });
    }
}
