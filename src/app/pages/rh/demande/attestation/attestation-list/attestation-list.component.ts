


import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';

import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { Agent } from '@core/models/rh/agent';
import { environment } from '@env/environment';
import { Absence } from '@core/models/rh/absence';
import { Service } from '@core/models/setting/service';
import { GlobalComponent } from 'src/app/global-component';
import { Direction } from '@core/models/setting/direction';
import { AgentService } from '@core/services/rh/agent.service';
import { AbsenceService } from '@core/services/rh/absence.service';
import { FilterService } from '@core/services/other/filter.service';
import { ServiceService } from '@core/services/setting/service.service';
import { DirectionService } from '@core/services/setting/direction.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { AttestationAddComponent } from '../attestation-add/attestation-add.component';
import { AttestationService } from '@core/services/rh/attestation.service';
import { Attestation } from '@core/models/rh/attestation';
import { AbsenceMotifService } from '@core/services/rh/absence-motif.service';
import { AbsenceMotif } from '@core/models/rh/absence-motif';

@Component({
  selector: 'app-attestation-list',
  templateUrl: './attestation-list.component.html',
  styleUrl: './attestation-list.component.scss'
})
export class AttestationListComponent implements OnInit {
  currentUser: any;
  filterForm: FormGroup;
  agents: Agent[] = [];
  attestations: Attestation[] = [];

  services: Service[] = [];
  directions: Direction[] = [];
  isLoading: boolean = false;
  breadCrumbItems!: Array<{}>;
  counts = GlobalComponent.counts;
  filterCollapsed: boolean = false;
  publicUrl = environment.publicUrl;
  theming=GlobalComponent.theming;
  
  etatRow = [
    { label: 'Sélectioner', value: null },
    { label: 'EN ATTENTE', value: 'ATTENTE' },
    { label: 'REJETER', value: 'REJETER' },
    { label: 'VALIDE', value: 'VALIDE' }
  ];

  constructor(
    private router: Router,
    private modalService: NgbModal,
    private formBuilder: FormBuilder,
    private agentService: AgentService,
    private filterService: FilterService,
    private attestationService: AttestationService,
    private serviceService: ServiceService,
    private tokenService: TokenStorageService,
    private directionService: DirectionService,
    private permissionsService: NgxPermissionsService,
   
  ) {
    this.initFilterForm();
    this.currentUser = this.tokenService.getDataToken();
  }

  ngOnInit(): void {
    this.getBreadCrumbItems();
    const permission = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permission);

    this.getAgents();
    this.getAttestations();
    this.getServices();
    this.getDirections();
  }

  /**
   * BreadCrumbItems
   * @param type 
   */
  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: 'RH', active: true },
      { label: 'Démande', active: true },
      { label: 'Attestation', active: true }
    ];
  }
  
  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ['ATTESTATION'],
      categorie: [null],
      name: [null],
      autre: [null],
      label: [null],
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
    this.filterForm.get('type')?.setValue('ATTESTATION');
  }

  getAgents() {
    this.agentService.index().subscribe(res => {this.agents = res})
  }

  getDirections() {
    this.directionService.index(null).subscribe(res => {this.directions = res})
  }

  getServices() {
    this.serviceService.index().subscribe(res => {this.services = res})
  }

  /** 
   * Filtre
   */
  onFilter() {
    this.attestations = [];
    this.isLoading = true;
    this.filterService.search(this.filterForm.getRawValue(), 'rh/absence', null).subscribe(
      res => {
        this.attestations = res.data;
        this.isLoading = false;
      }, err => { }
    )
  }

 
  getAttestations() {
    this.attestations = [];
    this.isLoading = true;
    this.attestationService.index().subscribe((res) => {
      if(res) {
        this.attestations = res;
        this.isLoading = false;
      } 
    }, error => { });
  }
  
  /**
   * Add absence
   */
  add() {
    this.modalService.dismissAll();
    this.attestationService.edit = false;
    this.openModal(AttestationAddComponent, 'xl', true, 'static', false, false, '',  {edit: true,});     
  }

  show(attestation: Attestation) {
    this.router.navigateByUrl(`/admin/rh/demande/attestations/show/${attestation.list.uuid}`);
  }

  edit(attestation: Attestation) {
    this.attestationService.setAttestation(attestation);
    this.attestationService.edit = true;
    this.openModal(AttestationAddComponent, 'xl', true, 'static');     
  }

  printer(attestation: Attestation){
    this.attestationService.printer('SHOW', this.currentUser.uuid, attestation.uuid);
  }
  
  printerAutorisation(attestation: Attestation): void {
    this.attestationService.printer('AUTORISATION', this.currentUser.uuid, attestation.uuid);
  }

  delete(absence: Absence) {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: { confirmButton: "btn btn-danger ms-2", cancelButton: "btn btn-light" },
      buttonsStyling: false
    });
    swalWithBootstrapButtons.fire({
      title: "Suppression",
      text: "Voulez-vous supprimer cet enregistrement ?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
      cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed) {
        this.attestationService.delete(absence.uuid).subscribe({
          next:(res) => {
            if (res.status === 'success') {
              Swal.fire('Opération réussie', 'La suppression a été éffectuée avec succès !', 'success');
              this.getAttestations();
            }
          }, error: (error) => {
            Swal.fire('Opération échouée', 'Erreur lors de la suppression de l\'absence !', 'error');
            console.error("Erreur => ", error)
          },
        });
      } else if (result.dismiss === Swal.DismissReason.cancel) { }
    });
  }
  
  onPrinterList() {
    this.attestationService.printer('LITE', this.currentUser.uuid, this.filterForm.getRawValue());
  }

  onExportList() {
    this.attestationService.export(this.currentUser.uuid, this.filterForm.getRawValue());
  }

  getAvatarImage(data:any) {
    return data?.fullPath ? `${this.publicUrl}/${data?.fullPath}` : 'assets/images/avatars/avatar.png';
  }

  getNiveauBadgeColor(niveau:string) {
    let badge = '';
    if(niveau === 'REJETE') {
      badge = 'danger'
    } else if(niveau === 'VALIDE') {
      badge = 'success'
    } else if(niveau === 'ATTENTE') {
      badge = 'warning'
    } else {
      badge = 'secondary'
    }
    return badge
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
      if(result === 'new') {
        this.getAttestations();
      }
    }, (reason) => {});
  }

}
