
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { environment } from '@env/environment';
import { Mission } from '@core/models/rh/mission';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { Component, Input, OnInit } from '@angular/core';
import { GlobalComponent } from 'src/app/global-component';
import { MissionService } from '@core/services/rh/mission.service';
import { FilterService } from '@core/services/other/filter.service';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { Globals } from '@core/helpers/globals';
import { MissionRapportComponent } from '@pages/rh/mission/mission-rapport/mission-rapport.component';
import { MissionRepportComponent } from '@pages/rh/mission/mission-repport/mission-repport.component';


@Component({
  selector: 'app-mission',
  templateUrl: './mission.component.html',
  styleUrls: ['./mission.component.scss']
})
export class MissionComponent implements OnInit {
  // @Input() parent: string = '';
  @Input() missions: Mission[] = [];
  @Input() isChild: boolean = false;

  currentUser = Globals.user;  
  isLoading: boolean = false;
  filterCollapsed: boolean = false;
  breadCrumbItems!: Array<{}>;
  filterForm!: UntypedFormGroup;
  counts = GlobalComponent.counts;
  etats: any[] = [
    {label: 'En attente de validation', value: 'ATTENTE'},
    {label: 'Valider', value: 'VALIDE'},
    {label: 'En cours de validation', value: 'EN COURS'},
    {label: 'Rejeter', value: 'REJETE'},
    {label: 'En revision', value: 'REVISION'},
    {label: 'Terminer', value: 'TERMINER'}
  ];
  selectedRowKeys: any[] = [];
  selectedRowsData: any[] = [];

  serviceSelected: any;
  directionSelected: any;
  departementSelected: any;
   user:any

  constructor(
    private router: Router,
    private modalService: NgbModal,
    private filterService: FilterService,
    private missionService: MissionService,
    private formBuilder: UntypedFormBuilder,
    private tokenService: TokenStorageService,
    private permissionsService: NgxPermissionsService
  ) { 
    this.user = this.tokenService.getDataToken(); 
    this.initFilterForm();
  }

  ngOnInit(): void {
    if(!this.isChild) {
      this.onFilter();
      this.getBreadCrumbItems();
      const groupe = this.tokenService.getPermissionToken();
      this.permissionsService.loadPermissions(groupe);
    }
    this.currentUser = this.tokenService.getDataToken();
  }

  onFilter() {
    this.missions = [];
    this.isLoading = true;
    this.filterService.search(this.filterForm.getRawValue(), 'rh/mission', this.user.agent).subscribe(
      res => {
        console.log(res.data)
        this.missions = res.data;
        this.isLoading = false;
      }, err => { }
    )
  }

  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ['MISSION'],
      numero: [null],
      service: [null],
      direction: [null],
      departement: [null],
      etat: [null],
      dateD: [null],
      dateF: [null],
      count: [25],
    })
  }

  onAdd() {
    this.missionService.edit = false
    this.missionService.interface = 'gestion'
    this.router.navigateByUrl(`/admin/rh/missions/add/new`)
  }
  onShow(item: Mission) {
    this.router.navigateByUrl(`/admin/rh/missions/show/${item.uuid}`)
  }
  onEdit(item: Mission) {
    this.missionService.edit = true    
    this.router.navigateByUrl(`/admin/rh/missions/add/${item.uuid}`)
  }
  setUuid(uuid, type) {
    if(type === "DIRECTION") {
      this.filterForm.get('direction')?.setValue(uuid ? uuid : null)
    }else if(type === "SERVICE") {
      this.filterForm.get('service')?.setValue(uuid ? uuid : null)
    }else {
      this.filterForm.get('departement')?.setValue(uuid ? uuid : null)
    }
  }

  rapport(item: Mission) {
    this.missionService.uuid = item?.uuid;
    this.missionService.edit = true;
   this.modal(MissionRapportComponent, 'modal-basic-title', 'xl', true, 'static');
  }

  repporter(item: Mission) {
   this.missionService.uuid = item?.uuid;
   this.missionService.edit = true;
    this.modal(MissionRepportComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  annuler(uuid, type) {
    let title = "Voulez-vous vraiment annuler la de missions."
    Swal.fire({
      title: '',
      text: title,
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="ri-check-3-line"></i> Valider',
      confirmButtonColor: '#1bc943',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        Swal.fire({
          title: "Attention en cliquant sur le bouton annulé toutes les actions dependant de la mission ne seront plus possibles.",
          text: "Voulez-vous vraiment annuler la mission ? Vous ne pourrez plus effectuer d'action sur la mission après annulation?",
          showCancelButton: true,
          confirmButtonText: '<i class="ri-check-3-line"></i> </i> Oui',
          cancelButtonText: 'Non',
          confirmButtonColor: '#1bc943',
        }).then((result: any) => {
          if (result.dismiss) {
          } else {
            Swal.fire({
              title: "Motif d'annulation",
              input: 'textarea',
              inputAttributes: {
                autocapitalize: 'off',
                placeholder: "Veuillez préciser le motif d'annulation"
              },
              showCancelButton: true,
              cancelButtonText: 'Annuler',
              confirmButtonText: 'Annuler <i class="fas fa-window-close"></i>',
              confirmButtonColor: 'red',
              preConfirm: (motif) => {
              },
              allowOutsideClick: () => !Swal.isLoading()
            }).then((result: any) => {
              if (result.value) {
                const data = {
                  motif: result.value,
                  uuid: uuid
                };
                this.missionService.annuler(data).subscribe((res: any) => {
                  if (res.status === 'success') {
                    if (type === 'MISSION') {
                      this.onFilter()
                      const index = this.missions.findIndex(x => x.uuid === uuid);
                      if (index !== -1) {
                        this.missions[index] = res.data;
                      }
                    }else if (type === 'DEMANDE'){
                      // const index = this.demandes.findIndex(x => x.uuid === uuid);
                      // this.demandeService.getSingle(uuid).subscribe((resp) => {
                      //   if(resp){
                      //     if (index !== -1) { this.demandes[index] = resp; }
                      //     return this.demandes;
                      //   }
                      // }, error => {} );
                    }
                    Swal.fire('', 'Annulation éffectuée avec succès !', 'success');
                  }
                });
              }
            })
          }
        });
      }
    });
  }


     rejet(uuid) {
      Swal.fire({
        title: 'Motif de rejet',
        input: 'textarea',
        inputAttributes: {
          autocapitalize: 'off',
          placeholder: 'Veuillez être préciser le motif de votre refus'
        },
        showCancelButton: true,
        cancelButtonText: 'Annuler',
        confirmButtonText: 'Rejeter <i class="fas fa-window-close"></i>',
        confirmButtonColor: 'green',
        preConfirm: (motif) => {
        },
        allowOutsideClick: () => !Swal.isLoading()
      }).then((result: any) => {
        if (result.value) {
          const data = {
            motif: result.value,
            uuid: uuid
          }
          this.missionService.rejete(data).subscribe((res: any) => {
            if (res.status === 'success') {
               this.onFilter() 
              Swal.fire('', 'Le refus a été éffectuée avec succès !', 'success');
            }
          });
        }
      })
    }
 

  printerMission(item: Mission,type) {
   this.missionService.printer(type, this.currentUser.uuid, item.uuid);
  }

  /**
  * BreadCrumb
  */
  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: 'Ressources Humaines', active: true },
      { label: 'Missions', active: true }
    ];
  }
  
  handleSelectionChange(event: any) {
    this.selectedRowKeys = event.selectedRowKeys;
    this.selectedRowsData = event.selectedRowsData;
  }
  deleteMultiple() {
    console.log("selectedRowKeys", this.selectedRowKeys);
    console.log("selectedRowsData", this.selectedRowsData);
  }
  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    this.filterForm.get('type')?.setValue('MISSION');
  }
  getEtatBadgeColor(etat: string) {
    let badgeColor = "";
    if (etat === "RESILIE") {
      badgeColor = "danger";
    } else if (etat === "ACTIF") {
      badgeColor = "success";
    } else if (etat === "INACTIF") {
      badgeColor = "warning";
    }
    return badgeColor;
  }
  getNiveauBadgeColor(niveau: string) {
    let badge = "";
    if (niveau === "REJETE") {
      badge = "danger";
    } else if (niveau === "VALIDE") {
      badge = "success";
    } else if (niveau === "ATTENTE") {
      badge = "warning";
    } else {
      badge = "secondary";
    }
    return badge;
  }
  onExtend(data: any) {
    // Logique de modification
  } 
  onPostpone(data: any) {
    // Logique de modification
  } 
  onCancel(item: any) {
    let title = "Voulez-vous vraiment annuler la de missions."
    let uuid = item.uuid;
    Swal.fire({
      title: '',
      text: title,
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="fas fa-check"></i> Valider',
      confirmButtonColor: '#1bc943',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        Swal.fire({
          title: "Attention en cliquant sur le bouton annulé toutes les actions dependant de la mission ne seront plus possibles.",
          text: "Voulez-vous vraiment annuler la mission ? Vous ne pourrez plus effectuer d'action sur la mission après annulation?",
          showCancelButton: true,
          confirmButtonText: '<i class="fas fa-check"></i> Oui',
          cancelButtonText: 'Non',
          confirmButtonColor: '#1bc943',
        }).then((result: any) => {
          if (result.dismiss) {
          } else {
            Swal.fire({
              title: "Motif d'annulation",
              input: 'textarea',
              inputAttributes: {
                autocapitalize: 'off',
                placeholder: "Veuillez préciser le motif d'annulation"
              },
              showCancelButton: true,
              cancelButtonText: 'Annuler',
              confirmButtonText: 'Annuler <i class="fas fa-window-close"></i>',
              confirmButtonColor: 'red',
              preConfirm: (motif) => {
              },
              allowOutsideClick: () => !Swal.isLoading()
            }).then((result: any) => {
              if (result.value) {
                const data = {
                  motif: result.value,
                  uuid: uuid
                };
                this.missionService.annuler(data).subscribe((res: any) => {
                  if (res.status === 'success') {
                     this.onFilter()
                    Swal.fire('', 'Annulation éffectuée avec succès !', 'success');
                  }
                });
              }
            })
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
     
    }, (reason) => {});
  }
}


