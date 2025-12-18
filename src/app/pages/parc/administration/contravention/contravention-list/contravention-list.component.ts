import Swal from 'sweetalert2';
import { Component, Input } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { GlobalComponent } from 'src/app/global-component';
import { FormBuilder, UntypedFormGroup } from '@angular/forms';
import { FilterService } from '@core/services/other/filter.service';
import { Contravention } from '@core/models/parc-auto/contravention';
import { EmitterService } from '@core/services/extra/emitter.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { ContraventionService } from '@core/services/parc-auto/contravention.service';
import { ContraventionAddComponent } from '../contravention-add/contravention-add.component';
import { ContraventionShowComponent } from '../contravention-show/contravention-show.component';

@Component({
  selector: 'app-contravention-list',
  templateUrl: './contravention-list.component.html',
  styleUrls: ['./contravention-list.component.scss']
})
export class ContraventionListComponent {

  type = "CONTRAVENTION";
  isLoading: boolean =false;
  selectedRowKeys: any[] = [];
  breadCrumbItems!: Array<{}>;
  selectedRowsData: any[] = [];
  filterForm!: UntypedFormGroup;
  counts = GlobalComponent.counts;
  theming = GlobalComponent.theming;
  widget: any;
  filterCollapsed: boolean = false;
  @Input() isChild: boolean = false;
  @Input() contraventions: Contravention[]= [];
  typeRow = [{ label: "CONTRAVENTION", value: "CONTRAVENTION" }];
  currentUser: any;

  constructor(
    private fb: FormBuilder,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private filterService: FilterService,
    private contraventionService: ContraventionService,
    private tokenService: TokenStorageService,
    private permissionsService: NgxPermissionsService,
  ) {
    const permission = JSON.parse(localStorage.getItem('permission-agr')) ? JSON.parse(localStorage.getItem('permission-agr')) : [];
    this.permissionsService.loadPermissions(permission);
    this.currentUser = this.tokenService.getDataToken();
  }

  ngOnInit() {
    this.initFilterForm();
    // this.emitter.event.subscribe((data) => {
    //   if (data.action === 'STATIONNEMENT_ADD') {
    //     this.appendToList(data.payload);
    //   }
    //   if (data.action === 'STATIONNEMENT_UPDATED') {
    //     this.update(data.payload);
    //   }
    // });
    this.getData()
    this.getContravention();
    console.log("contraventions:",this.getContravention());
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

  getData(){
    this.contraventionService.index().subscribe((res: any) => {
      if (res) {
        let total = 0;
        let montant = 0;
        
        res.forEach(item => {
          total += 1;
          montant += item.montant || 0;
        });
        
        this.widget = {
          total: total,
          montant: montant
        }
      }
    });
  }

  initFilterForm() {
    this.filterForm = this.fb.group({
      type: ['CONTRAVENTION'],
      compagnie: [null],
      etat: [null],
      dateD: [null],
      dateF: [null],
      create: [null],
      ordre: ['ASC'],
      count: [10],
    });
  }

  getContravention() {
    this.isLoading = true;
    this.contraventions = [];
    this.contraventionService.index().subscribe(
      res => {
        if (res) {
          this.contraventions = res;
        }
        this.isLoading = false;
      },
      error => {
        this.isLoading = false;
        // Optionally, handle the error here (e.g., show a message)
      }
    );
  }

  onExport() {
    // this.categorieService.getExport(this.userSession.uuid, this.filter);
    this.contraventionService.export(this.currentUser.uuid, this.onFilter());
  }

  onImport() {
    // this.openModal(ImportComponent, 'md', true, 'static', false, false, '', { type: 'DIRECTION' })
    
  }

  onPrinter() {
    this.contraventionService.printer('LISTE', this.currentUser.uuid, this.filterForm.getRawValue());
  }

  onGenerateImportModel() {
    this.contraventionService.getGenerer();
  }

  /**
      * Open modal
      * @param content modal content
      */
    add() {
      this.openModal(ContraventionAddComponent, 'xl', true, 'static', false, false, '',  {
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

    onDelete(contravention: Contravention) {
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
            this.contraventionService.delete(contravention.uuid).subscribe((res: any) => {
              if (res.status === 'success') {
                const index = this.contraventions.findIndex(x => x.id === contravention.id);
                if (index !== -1) { this.contraventions.splice(index, 1); }
                Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
              }
            });
          }
        });
    }

    printerContravention(row): void {
      // this.vidangeService.getPrinter('SHOW', this.userSession.uuid, row.uuid);
    }

    editContravention(row) {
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
      this.contraventions.unshift(row);
    }

    showContravention(row) {
      this.contraventionService.setContravention(row)
      this.modal(ContraventionShowComponent, 'modal-basic-title', 'xl', true, 'static')
    }

    modal(component, type, size, center, backdrop) {
      this.modalService.open(component, {
        ariaLabelledBy: type,
        size: size,
        centered: center,
        backdrop: backdrop
      }).result.then((result: any) => {
        if (result == 'new') {
          this.contraventionService.index().subscribe(res => { return this.contraventions = res; }, error => { });
        }
      }, (reason) => { });
    }

    onResetFilterForm() {
      this.filterForm.reset();
      this.onFilter();
    }
  
    onFilter() {
      this.contraventions = []
      this.isLoading = true;
      this.filterService.search(this.filterForm.getRawValue(), 'parc/vehicule', null).subscribe(
        res => {
          this.contraventions = res.data;
          this.isLoading = false;
        },
        err => {console.log('error de chargement du filtre', err);}
      );
    }
}
