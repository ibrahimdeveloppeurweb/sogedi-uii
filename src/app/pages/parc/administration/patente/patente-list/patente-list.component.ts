import Swal from 'sweetalert2';
import { Component, Input } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { Patente } from '@core/models/parc-auto/patente';
import { GlobalComponent } from 'src/app/global-component';
import { FormBuilder, UntypedFormGroup } from '@angular/forms';
import { FilterService } from '@core/services/other/filter.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { PatenteService } from '@core/services/parc-auto/patente.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { PatenteAddComponent } from '../patente-add/patente-add.component';
import { PatenteShowComponent } from '../patente-show/patente-show.component';

@Component({
  selector: 'app-patente-list',
  templateUrl: './patente-list.component.html',
  styleUrls: ['./patente-list.component.scss']
})
export class PatenteListComponent {
  type = "PATENTE";
  isLoading: boolean =false;
  selectedRowKeys: any[] = [];
  breadCrumbItems!: Array<{}>;
  selectedRowsData: any[] = [];
  filterForm!: UntypedFormGroup;
  counts = GlobalComponent.counts;
  theming = GlobalComponent.theming;
  filterCollapsed: boolean = false;
  @Input() isChild: boolean = false;
  @Input() patentes: Patente[]= [];
  typeRow = [{ label: "PATENTE", value: "PATENTE" }];
  currentUser: any;

  constructor(
    private fb: FormBuilder,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private filterService: FilterService,
    private patenteService: PatenteService,
    private tokenService: TokenStorageService,
    private permissionsService: NgxPermissionsService,
  ) {
    const permission = JSON.parse(localStorage.getItem('permission-agr')) ? JSON.parse(localStorage.getItem('permission-agr')) : [];
    this.permissionsService.loadPermissions(permission);
  }

  ngOnInit() {
    this.currentUser = this.tokenService.getDataToken();
    this.initFilterForm();
    // this.emitter.event.subscribe((data) => {
    //   if (data.action === 'STATIONNEMENT_ADD') {
    //     this.appendToList(data.payload);
    //   }
    //   if (data.action === 'STATIONNEMENT_UPDATED') {
    //     this.update(data.payload);
    //   }
    // });
    this.getPatente();
  }

  getEtatBadgeColor(etat: string): string {
    switch (etat) {
      case 'ACTIF':
        return 'success';
      case 'INACTIF':
        return 'danger';
      default:
        return 'secondary';
    }
  }

  initFilterForm() {
    this.filterForm = this.fb.group({
      type: ['PATENTE'],
      compagnie: [null],
      etat: [null],
      dateD: [null],
      dateF: [null],
      create: [null],
      ordre: ['ASC'],
      count: [10],
    });
  }

  getPatente(){
    this.patentes=[];
    this.patenteService.index().subscribe(res =>{
      if(res) {
        this.patentes = res;
        console.log(res)
        this.isLoading = false;
      }
    }, error => { });
  }

  onExport() {
    this.patenteService.export(this.currentUser.uuid, this.onFilter());
    // this.categorieService.getExport(this.userSession.uuid, this.filter);
  }

  onImport() {
    // this.openModal(ImportComponent, 'md', true, 'static', false, false, '', { type: 'DIRECTION' })
  }

  onPrinter() {
    this.patenteService.printer('LISTE', this.tokenService.getDataToken().uuid, this.filterForm.getRawValue());
  }

  onGenerateImportModel() {
    this.patenteService.getGenerer();
  }

  /**
      * Open modal
      * @param content modal content
      */
  add() {
    this.openModal(PatenteAddComponent, 'xl', true, 'static', false, false, '',  {
      edit: false,
    });
  }

  edit(row) {
    // this.openModal(VidangeAddComponent, 'lg', true, 'static', false, false, '',  {
    //   edit: true,
    //   categorie: row,
    //   categorieP: row.categories
    // });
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
          ;
        }
      }, (reason) => {});
    }

    onDelete(patente: Patente) {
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
      }).then((willDelete) => {
          if (willDelete.dismiss) {
          } else {
            this.patenteService.delete(patente.uuid).subscribe((res: any) => {
              if (res.status === 'success') {
                const index = this.patentes.findIndex(x => x.id === patente.id);
                if (index !== -1) { this.patentes.splice(index, 1); }
                Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
              }
            });
          }
        });
    }

    printerStationnement(row): void {
      // this.vidangeService.getPrinter('SHOW', this.userSession.uuid, row.uuid);
    }

    editStationnement(row) {
      // this.stationnementService.setStationnement(row);
      // this.stationnementService.edit = true;
      // this.modal(StationnementAddComponent, 'modal-basic-title', 'xl', true, 'static');
    }

    update(row): void {
      // const index = this.stationnements.findIndex(x => x.uuid === row.uuid);
      // if (index !== -1) {
      //   this.stationnements[index] = row;
      // }
    }

    appendToList(row): void {
      this.patentes.unshift(row);
    }

    showPatente(row) {
      // this.patenteService.getPatente(row)
      this.patenteService.setPatente(row)
      this.modal(PatenteShowComponent, 'modal-basic-title', 'xl', true, 'static')
    }

    modal(component, type, size, center, backdrop) {
      this.modalService.open(component, {
        ariaLabelledBy: type,
        size: size,
        centered: center,
        backdrop: backdrop
      }).result.then((result: any) => {
        if (result == 'new') {
          this.patenteService.index().subscribe(res => { return this.patentes = res; }, error => { });
        }
      }, (reason) => { });
    }

    onResetFilterForm() {
      this.filterForm.reset();
      this.onFilter();
    }
  
    onFilter() {
      this.patentes = []
      this.isLoading = true;
      this.filterService.search(this.filterForm.getRawValue(), 'parc/vehicule', null).subscribe(
        res => {
          this.patentes = res.data;
          this.isLoading = false;
        },
        err => {console.log('error de chargement du filtre', err);}
      );
    }
}
