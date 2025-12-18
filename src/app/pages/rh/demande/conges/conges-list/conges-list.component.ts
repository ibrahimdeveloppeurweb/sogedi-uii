import Swal from 'sweetalert2';
import { Subscription } from 'rxjs';
import { Router } from '@angular/router';
import { Conge } from '@core/models/rh/conge';
import { Agent } from '@core/models/rh/agent';
import { Component, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { GlobalComponent } from 'src/app/global-component';
import { CongeService } from '@core/services/rh/conge.service';
import { AgentService } from '@core/services/rh/agent.service';
import { DemandeService } from '@core/services/rh/demande.service';
import { FilterService } from '@core/services/other/filter.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { CongesAddComponent } from '../conges-add/conges-add.component';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { CongesValidateComponent } from '../conges-validate/conges-validate.component';
import moment from 'moment';

@Component({
  selector: 'app-conges-list',
  templateUrl: './conges-list.component.html',
  styleUrl: './conges-list.component.scss'
})
export class CongesListComponent implements OnInit {

  agents: Agent[] = [];
  currentUser: any;
  filterForm!: UntypedFormGroup;  
  breadCrumbItems!: Array<{}>;
  selectedRowKeys: any[] = [];
  selectedRowsData: any[] = [];
  isLoading: boolean = false;
  counts = GlobalComponent.counts;
  unsubscribe: Subscription[] = [];
  filterCollapsed: boolean = false;
  conges: Conge[] = [];
  theming = GlobalComponent.theming;

  constructor(
    private router: Router,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private congeService: CongeService,
    private agentService: AgentService,
    private filterService: FilterService,
    private demandeService: DemandeService,
    private formBuilder: UntypedFormBuilder,
    private tokenService: TokenStorageService,
    private permissionsService: NgxPermissionsService
  ) { 
    this.initFilterForm();
  }

  ngOnInit(): void {
    this.getConges();
    this.getBreadCrumbItems();
    const permission = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permission);
    this.currentUser = this.tokenService.getDataToken();
  }

  /**
  * BreadCrumb
  */
  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: 'RH', active: true },
      { label: 'Congés', active: true }
    ];
  }

  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ['Conges'],
      code: [null],
      name: [null],
      user: [null],
      dateD: [null],
      dateF: [null],
      dateCreation: [null],
      create: [null],
      count: [25],
    })
  }

  getConges() {
    this.isLoading = true;
    this.congeService.index().subscribe((res) => {
      if(res) {
        this.conges = res;
        this.isLoading = false;
      } 
    }, error => { 
      console.log('error', error); 
      this.isLoading = false;
    });
  }

  getAgents() {
    this.agentService.index().subscribe(res => {this.agents = res})
  }

  update(row): void {
    const index = this.conges.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.conges[index] = row;
    }
  }
  
  onFilter() {
    this.conges = [];
    this.isLoading = true;
    this.filterService.search(this.filterForm.getRawValue(), 'projet', null).subscribe(
      res => {
        this.conges = res.data;
        this.isLoading = false;
      }, err => { 
        console.log('error de chargement du filtre', err);
        this.isLoading = false;
      }
    )
  }
  
  onPrinterList() {
    this.congeService.printer('LISTE', this.currentUser.uuid, this.filterForm.getRawValue());
  }
  
  printer(conge: Conge) {
    this.congeService.printer('SHOW', this.currentUser.uuid, conge.uuid);
  }

  onExportList() {
    this.congeService.export(this.currentUser.uuid, this.filterForm.getRawValue());
  }

  onExport() {
    this.congeService.export(this.currentUser.uuid, this.filterForm.getRawValue());
  }

  onAdd() {
      this.openModal(CongesAddComponent, 'xl', true, 'static', false, false, '', { edit: false })
  }

  /**
   * Add absence
   */
  add() {
    const modalRef = this.modalService.open(CongesAddComponent, {
      size: 'xl', centered: true, backdrop: 'static', animation: true
    })
    modalRef.result.then((result: any) => {})
  }

  onEdit(conge: Conge) {
    this.openModal(CongesAddComponent, 'xl', true, 'static', false, false, '', { edit: true, conge: conge })
  }

  onShow(conge: Conge) {
    this.router.navigateByUrl(`/admin/rh/demande/conges/show/${conge.uuid}`)
  }

  onValider(conge: Conge) {
    this.openModal(CongesValidateComponent, 'xl', true, 'static', false, false, '', { edit: true, conge: conge })
  }

  demande(item) {
    const data = {
      id: null,
      uuid: null,
      type: 'CONGES',
      conges: item.list.uuid
    }
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment demarrer ce congés ?',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="fas fa-check"></i> Demarrer',
      confirmButtonColor: '#1bc943',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        this.demandeService.add(data).subscribe((res: any) => {
          if (res.status === 'success') {
            this.update(res.data.conges)
            Swal.fire('', 'La demande de congés a été éffectuée avec succès !', 'success');
          }
        });
      }
    });
  }
    
  onDelete(conge: Conge) {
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
    }).then((result) => {
      if (result.isConfirmed) {
        const deletion = this.congeService.delete(conge.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            this.getConges()
          }
        })
        this.unsubscribe.push(deletion);
      } else if (result.dismiss === Swal.DismissReason.cancel) {}
    });
  }
  
  handleSelectionChange(event: any) {
    this.selectedRowKeys = event.selectedRowKeys;
    this.selectedRowsData = event.selectedRowsData;
  }

  deleteMultiple() {
    console.log("selectedRowKeys", this.selectedRowKeys);
    console.log("selectedRowsData", this.selectedRowsData);
  }

  openModal(
    content: any, size?: 'sm' | 'md' | 'lg' | 'xl' | string, 
    centered: boolean = true, 
    backdrop?: boolean | 'static', 
    fullscreen?: boolean, 
    scrollable?: boolean,
    windowClass?: string,  
    datas?: any
  ) {
    const modalRef = this.modalService?.open(
      content, 
      {
        ariaLabelledBy: 'modal-basic', 
        size: size, centered: centered, 
        backdrop: backdrop, 
        windowClass: windowClass, 
        fullscreen: fullscreen, 
        scrollable: scrollable, 
        animation: true
      }
    );
    
    modalRef.componentInstance.modalRefData = datas;
    modalRef.result.then((result: any) => {
      if(result === 'Success') {
        this.getConges();
      }
    }, (reason) => {});
  }

  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    this.filterForm.get('type')?.setValue('PND');
  }

  getNiveauBadgeColor(niveau: string) {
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

  /**
   * ✅ NOUVEAU: Vérifier si un congé a été modifié
   */
  isCongeModified(conge: any): boolean {
    if (!conge.departD || !conge.retourD || !conge.nbJourD) {
      return false;
    }
    console.log("sssss",conge);
    
    const debutActuel = moment(conge.departD).format('YYYY-MM-DD');
    const finActuel = moment(conge.retourD).format('YYYY-MM-DD');
    const debutInitial = moment(conge.depart).format('YYYY-MM-DD');
    const finInitial = moment(conge.fin).format('YYYY-MM-DD');
    
    return debutActuel !== debutInitial || 
           finActuel !== finInitial || 
           conge.nbJour !== conge.nbJourD;
  }

  /**
   * ✅ NOUVEAU: Obtenir le texte de modification
   */
  getModificationText(conge: any): string {
    if (!this.isCongeModified(conge)) {
      return '';
    }
    
    const changes: string[] = [];
    
    if (moment(conge.debut).format('YYYY-MM-DD') !== moment(conge.departD).format('YYYY-MM-DD')) {
      changes.push('Date début');
    }
    
    if (moment(conge.fin).format('YYYY-MM-DD') !== moment(conge.retourD).format('YYYY-MM-DD')) {
      changes.push('Date fin');
    }
    
    if (conge.nbJour !== conge.nbJourD) {
      changes.push(`Jours (${conge.nbJourD} → ${conge.nbJour})`);
    }
    
    return changes.join(', ');
  }
}