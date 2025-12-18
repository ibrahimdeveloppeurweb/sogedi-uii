import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { Globals } from '@core/helpers/globals';
import { DevisQuantitatifService } from '@core/services/dmc/devis-quantitatif.service';
import { LotService } from '@core/services/dmc/lot.service';
import { PlanningDecompteService } from '@core/services/projet/planning-decompte.service';
import { environment } from '@env/environment';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import { PlanningDecompteShowComponent } from '../planning-decompte-show/planning-decompte-show.component';
import { PlanningDecompteAddComponent } from '../planning-decompte-add/planning-decompte-add.component';
import Swal from 'sweetalert2';
import { ProjetService } from '@core/services/projet/projet.service';

@Component({
  selector: 'app-planning-decompte-list',
  templateUrl: './planning-decompte-list.component.html',
  styleUrl: './planning-decompte-list.component.scss'
})
export class PlanningDecompteListComponent implements OnInit {
    @Input() lot: any;
    @Input() projet: any;
    @Input() isChild: boolean = false;
    @Input() planningDecomptes: any[];
    @Output() reload = new EventEmitter<void>();
  
    currentUser= Globals.user;
    isLoading: boolean = false;
    breadCrumbItems!: Array<{}>;
    counts = GlobalComponent.counts;
    theming = GlobalComponent.theming;
    publicUrl = environment.publicUrl;
    selectedRowKeys: any[] = [];
    selectedRowsData: any[] = [];

  constructor(
    private router: Router,
    private modalService: NgbModal,
    private dqService: DevisQuantitatifService,
    private planningDecompteService: PlanningDecompteService,
    private lotService: LotService,
    private projetService: ProjetService,

  ) {
  }

  ngOnInit() {
    if (!this.isChild) {
      this.getPlannig()
    }
  }
  getPlannig(){
    this.planningDecomptes = []
      this.planningDecompteService.index(null).subscribe((res) => {
        if (res) {
          this.planningDecomptes = res          
        } else {
          this.planningDecomptes = []
        }
      })

  }

  onAdd() {
    this.modalService.dismissAll();
    this.lotService.setLot(this.lot)
    this.planningDecompteService.edit = false;
    this.projetService.setProjet(this.projet)
    this.modal(PlanningDecompteAddComponent, "modal-basic-title", "xl", true, "static");  
  }


  showDetails(item) {    
    this.planningDecompteService.setPlanningDecompte(item);
    this.modal(PlanningDecompteShowComponent, 'modal-basic-title', 'xl', true, 'static')
   }

  editDetails(item) {
    console.log(item)
    this.planningDecompteService.edit = true;
    this.planningDecompteService.setPlanningDecompte(item);
    this.lotService.setLot(this.lot)
    this.modal(PlanningDecompteAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  modal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {}, (reason) => {});
  }
  delete(row) {
        const swalWithBootstrapButtons = Swal.mixin({
          customClass: { confirmButton: "btn btn-danger ms-2", cancelButton: "btn btn-light" },
          buttonsStyling: false
        });
        swalWithBootstrapButtons.fire({
          title: "Suppresion",
          text: "Voulez-vous supprimer cet enregistrement ?",
          icon: "question",
          showCancelButton: true,
          confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
          cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
          reverseButtons: true
        }).then((willDelete) => {
        if (willDelete.dismiss) {
        } else {
          this.planningDecompteService.delete(row.uuid).subscribe((res: any) => {
            if (res.status === 'success') {
              const index = this.planningDecomptes.findIndex(x => x.id === row.id);
              if (index !== -1) { this.planningDecomptes.splice(index, 1); }
              Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
            }
          });
        }
      });
    }
    handleSelectionChange(event: any) {
      this.selectedRowKeys = event.selectedRowKeys;
      this.selectedRowsData = event.selectedRowsData; 
    }

  

}
