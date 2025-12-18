import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { RapportVehicule } from '@core/models/parc-auto/rapport-vehicule';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { FilterService } from '@core/services/other/filter.service';
import { environment } from '@env/environment';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { GlobalComponent } from 'src/app/global-component';
import { ControleAddComponent } from '../controle-add/controle-add.component';
import Swal from 'sweetalert2';
import { ControleShowComponent } from '../controle-show/controle-show.component';
import { RapportVehiculeService } from '@core/services/parc-auto/rapport-vehcicule.service';
import { EmitterService } from '@core/services/extra/emitter.service';

@Component({
  selector: 'app-controle-list',
  templateUrl: './controle-list.component.html',
  styleUrl: './controle-list.component.scss'
})
export class ControleListComponent implements OnInit {
  
currentUser: any;
  filterForm: FormGroup;
  @Input() rapports: RapportVehicule[];
    isLoading: boolean = false;
    breadCrumbItems!: Array<{}>;
    counts = GlobalComponent.counts;
    filterCollapsed: boolean = false;
    publicUrl = environment.publicUrl;
  theming = GlobalComponent.theming;
    etatsRow = [
    { label: "Disponible", value: "DISPONIBLE" },
    { label: "Occuper", value: "OCCUPE" },
    { label: "En réparation", value: "REPARATION" },
    { label: "En panne", value: "PANNE" },
    { label: "En mission", value: "MISSION" },
    { label: "Réformer", value: "REFORMER" },
  ];
  constructor(
    private router:Router,
    private modalService: NgbModal,
    private formBuilder: FormBuilder,
    private filterService: FilterService,
    private emitter: EmitterService,      
    private tokenService: TokenStorageService,
    private permissionsService: NgxPermissionsService, 
    private rapportVehiculeService: RapportVehiculeService
  ) 
    {
    this.initFilterForm();
    this.currentUser = this.tokenService.getDataToken();
  }
  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: 'Flottes', active: true },
      { label: 'Rapports', active: true }
    ];
     this.emitter.event.subscribe((data) => {
        if (data.action === 'CONTROLE_ADD') {
            this.getData();
        }
    });
  }
  ngOnInit(): void {
    this.getBreadCrumbItems();
    this.getData();
    const permission = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permission);
  }
  
  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ['RAPPORT'],
      name: [null],
      etat: [null],
      dateD: [null],
      dateF: [null],
      designation: [null],
      libelle: [null],
      code: [null],
      ordre: [null],
      count: [25],
      user: [null]
    })
  }
  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    this.filterForm.get('type')?.setValue('RAPPORT');
  }
  /** 
   * Filtre
   */
  onFilter() {
    this.rapports = [];
    this.isLoading = true;
    this.filterService.search(this.filterForm.getRawValue(), 'parc/vehicule', null).subscribe(
      res => {
        this.rapports = res.data;
        this.isLoading = false;
      }, err => { }
    )
  }
  getData() {
   this.rapports = [];
      this.isLoading = true;
      this.rapportVehiculeService.index().subscribe((res) => {
        if(res) {
          this.rapports = res;
          console.log(res)
          this.isLoading = false;
        } 
      }, error => { });  
  }
  appendToList(row): void {
    this.rapports.unshift(row);
  }
  update(row): void {
    const index = this.rapports.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.rapports[index] = row;
    }
  }
  edit(row) {
      this.rapportVehiculeService.setRapportVehicule(row);
      this.rapportVehiculeService.edit = true;
      this.modal(ControleAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  show(row) {
    this.rapportVehiculeService.setRapportVehicule(row)
      this.modal(ControleShowComponent, 'modal-basic-title', 'xl', true, 'static');

  }

  add() {
    this.modalService.dismissAll();
    this.rapportVehiculeService.edit = false;
    this.modal(ControleAddComponent, 'modal-basic-title', 'xl', true, 'static'); 
   }
  onExportList() {
  throw new Error('Method not implemented.');
  }
  onPrinterList() {
    this.rapportVehiculeService.printer('LISTE', this.currentUser.uuid, this.filterForm.getRawValue());
  }
  delete(item?) {
      Swal.fire({
        title: '',
        text: 'Voulez-vous vraiment supprimer cet enrégistrement ?',
        icon: 'warning',
        showCancelButton: true,
        showCloseButton: true,
        cancelButtonText: 'Annuler',
        confirmButtonText: 'Supprimer <i class="fas fa-trash-alt"></i>',
        confirmButtonColor: '#d33',
      }).then((willDelete) => {
        if (willDelete.dismiss) {
        } else {
          this.rapportVehiculeService.delete(item.uuid).subscribe((res: any) => {
            if (res.status === 'success') {
              const index = this.rapports.findIndex(x => x.id === item.id);
              if (index !== -1) { this.rapports.splice(index, 1); }
              Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
            }
          });
        }
      });
    }
    modal(component, type, size, center, backdrop) {
        this.modalService.open(component, {
          ariaLabelledBy: type,
          size: size,
          centered: center,
          backdrop: backdrop
        }).result.then(
        (result: any) => {        
          if (result === 'new' || result === 'updated') {
              this.getData()    
          }
        },
        (reason) => {
          console.log('Modal fermé sans résultat:', reason);
        }
      );
    }
}