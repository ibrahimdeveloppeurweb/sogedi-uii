import moment from 'moment';
import { Router } from '@angular/router';
import { Absence } from '@core/models/rh/absence';
import { Demande } from '@core/models/rh/demande';
import { environment } from '@env/environment';
import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FilterService } from '@core/services/other/filter.service';
import { NgxPermissionsService } from 'ngx-permissions';
import { CongeService } from '@core/services/rh/conge.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { CourseService } from '@core/services/rh/course.service';
import { AbsenceService } from '@core/services/rh/absence.service';
import { DemandeService } from '@core/services/rh/demande.service';
import { ProgrammeRhService } from '@core/services/rh/programme-rh.service';
import { GlobalComponent } from 'src/app/global-component';
import { UntypedFormGroup, UntypedFormBuilder } from '@angular/forms';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { ProgrammeAddComponent } from '@pages/projet/programme/programme-add/programme-add.component';
import { AbsenceAddComponent } from '@pages/rh/demande/absence/absence-add/absence-add.component';
import { el } from '@fullcalendar/core/internal-common';
import { Conge } from '@core/models/rh/conge';
import { CongesAddComponent } from '@pages/rh/demande/conges/conges-add/conges-add.component';
import { Subscription } from 'rxjs';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { Attestation } from '@core/models/rh/attestation';
import { AttestationService } from '@core/services/rh/attestation.service';

@Component({
  selector: 'app-absence',
  templateUrl: './absence.component.html',
  styleUrls: ['./absence.component.scss']
})
export class AbsenceComponent implements OnInit {
  publicUrl = environment.publicUrl;
  filter: any;
  isLoading: boolean = false;
  breadCrumbItems!: Array<{}>;
  selectedRowKeys: any[] = [];
  selectedRowsData: any[] = [];
  filterCollapsed: boolean = false;
  filterForm!: UntypedFormGroup;
  counts = GlobalComponent.counts;
  courses = [];
  planConges = [];
  programmes = [];
  absences: Absence[] = [];
  demandes: Demande[] = [];
  attestations: Attestation[] = [];

  columns: any[] = [];
  type: string = 'ABSENCE'
  visible: boolean = false;
  libelle: boolean = false;
  label: boolean = true;
  autre: boolean = true;
  // userSession = Globals.user;
  designation: boolean = false;
  etatTitle: string = ""
  categorieTitle: string = ""
  userTitle = 'Crée le';
  labelTitle = 'Direction';
  autreTitle = 'Service';
  libelleTitle = 'Fonction';
  designationTitle = 'Grade';
  etatRow = []
  categorieRow = [];
  typeRow = [
    { label: 'ABSENCE', value: 'ABSENCE' },
    // { label: 'COURSE', value: 'COURSE' },
    // { label: 'ATTESTATION', value: 'ATTESTATION' },
    // { label: 'LISTE DES CONGES PLANIFIE', value: 'CONGES' },
    // { label: 'PLANNING CONGES ANNUEL', value: 'PROGRAMME' }
  ];
  nbreJourAbs: any;
  currentDate = new Date();
  daysFeries: any[] = [];
  // dtOptions: any = Globals.dataTable;

  user: any;
  directionSelected: any;
  serviceSelected: any;
  departementSelected: any;
  unsubscribe: Subscription[] = [];
  currentUser: any;

  constructor(
    public router: Router,
    // public globals: ThemeOptions,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private congesService: CongeService,
    private courseService: CourseService,
    private filterService: FilterService,
    private absenceService: AbsenceService,
    private demandeService: DemandeService,
    private programmeService: ProgrammeRhService,
    private permissionsService: NgxPermissionsService,
    private formBuilder: UntypedFormBuilder,
    private tokenService: TokenStorageService,
    private attestationService: AttestationService
    
    
   
  ) {
    this.user = JSON.parse(localStorage.getItem('sgd_token')) ? JSON.parse(localStorage.getItem('sgd_token')) : null;
    const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
    this.permissionsService.loadPermissions(permission);
    this.initFilterForm();
    this.getAbsences()
    this.currentUser = this.tokenService.getDataToken();

    
  }

  ngOnInit() {
    this.getBreadCrumbItems(this.type);
    this.setupTypeListener();
    this.setupAbsenceColumns();
    this.emitter.event.subscribe((data) => {
      if (data.action === 'ABSENCE_ADD') {
          this.getAbsences()
      }
      if (data.action === 'ABSENCE_UPDATED') {
        this.updateAbsence(data.payload);
      }     
    });

  }

  onChangeType($event) {
    const typeSelected: any = $event.target.value;
    this.type = typeSelected;
    this.getBreadCrumbItems(typeSelected);
    if (typeSelected === 'ABSENCE') {
      this.absences = [];
      // this.user.agent
     this.getAbsences()
    } else if (typeSelected === 'CONGES') {
    }

  }
  getAbsences(){
      this.absenceService.index(this.user?.agent).subscribe((res) => {
        return this.absences = res;
      }, error => { }
      );
  }

  setupTypeListener() {
    this.filterForm.get('type')?.valueChanges.subscribe(value => {
      this.onChangeLoad(value);
    });
  }
  getAvatarImage(data: any) {
    return data?.fullPath ? `${this.publicUrl}/${data?.fullPath}` : 'assets/images/avatars/avatar.png';
  }
  getNiveauBadgeColor(niveau: string) {
    let badge = '';
    if (niveau === 'REJETE') {
      badge = 'danger'
    } else if (niveau === 'VALIDE') {
      badge = 'success'
    } else if (niveau === 'ATTENTE') {
      badge = 'warning'
    } else {
      badge = 'secondary'
    }
    return badge
  }

  deleteAbsence(absence: Absence) {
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
        this.absenceService.delete(absence.uuid).subscribe({
          next: (res) => {
            if (res.status === 'success') {
              Swal.fire('Opération réussie', 'La suppression a été éffectuée avec succès !', 'success');
              this.getAbsences();
            }
          }, error: (error) => {
            Swal.fire('Opération échouée', 'Erreur lors de la suppression de l\'absence !', 'error');
            console.error("Erreur => ", error)
          },
        });
      } else if (result.dismiss === Swal.DismissReason.cancel) { }
    });
  }

  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ['ABSENCE'],
      libelle: [''],
      autre: [''],
      label: [''],
      etat: [''],
      dateD: [''],
      dateF: [''],
      count: [25]
    });
  }

  handleSelectionChange(event: any) {
    this.selectedRowKeys = event.selectedRowKeys; //Tableau de id
    this.selectedRowsData = event.selectedRowsData; //Tableau d'element sélectionne1
  }

  deleteMultiple() {
    console.log("selectedRowKeys", this.selectedRowKeys);
    console.log("selectedRowsData", this.selectedRowsData);
  }

  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    this.filterForm.get('type')?.setValue('ABSENCE');
  }

  getBreadCrumbItems(type: any) {
    let title = 'Absences'
    if (type === "ABSENCE") {
      title = 'Absences';
    } else if (type === "COURSE") {
      title = 'Courses';
    } else if (type === "DEMANDE_CONGES") {
      title = 'congés';
    } else if (type === "CONGES") {
      title = 'Congés planifiés';
    } else if (type === "PROGRAMME") {
      title = 'Programme de congés';
    } else if (type === 'DEMANDE_CONGES') {
      title = 'congés';
    }

    this.breadCrumbItems = [
      { label: 'DEMANDE', active: true },
      { label: title, active: true }
    ];
  }


  appendToListAbsence(row): void {
     this.absences.unshift(row);
  }
  updateAbsence(row): void {
    const index = this.absences.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.absences[index] = row;
    }
  }
  getConges(){
        this.congesService.index(this.user?.agent, null).subscribe((res) => {
        return this.planConges = res;
      }, error => { }
      );
  }
  onFilter() {
    const $event = this.filterForm.getRawValue();
    this.filterService.type = this.type;
    this.filter = null
    this.absences = []
    this.courses = []
    this.planConges = []
    this.programmes = []
    this.demandes = []
    this.filterService.search($event, 'rh/absence', this.user?.agent).subscribe(
      res => {
        this.filter = this.filterService.filter
        if (this.type === 'ABSENCE') {
          this.absences = res.data;
        } else if (this.type === 'PROGRAMME') {
          this.programmes = res.data;
        } else if (this.type === 'CONGES') {
          this.planConges = res.data;
        } else if (this.type === 'COURSE') {
          this.courses = res.data;
        } else if (this.type === 'DEMANDE_CONGES') {
          this.demandes = res.data;
        }
      }, err => { })
  }

  onChangeLoad($event) {
    this.type = $event
    if ($event === 'ABSENCE') {
      this.absences = [];
      this.labelTitle = 'Direction';
      this.autreTitle = 'Service';
      this.label = true;
      this.autre = true;
      this.libelle = false;
      this.designation = false;
      this.visible = false;
      this.etatTitle = 'Etat';
      this.etatRow = [
        { label: 'EN ATTENTE', value: 'ATTENTE' },
        { label: 'REJETER', value: 'REJETER' },
        { label: 'VALIDE', value: 'VALIDE' }
      ];
      this.setupAbsenceColumns();
      // this.absenceService.getList(this.user.agent).subscribe((res) => {
      //   return this.absences = res; }, error => {}
      // );
    } else if ($event === 'CONGES') {
      this.planConges = [];
      this.labelTitle = 'Direction';
      this.autreTitle = 'Service';
      this.libelleTitle = 'Fonction';
      this.designationTitle = 'Grade';
      this.label = true;
      this.autre = true;
      this.libelle = true;
      this.designation = true;
      this.visible = false;
      this.setupCongesColumns();
      this.getConges()
    } else if ($event === 'PROGRAMME') {
      this.visible = true;
      this.setupProgrammeColumns();
      this.programmeService.index('CONGES', this.user?.agent).subscribe((res) => {
        return this.programmes = res;
      }, error => { }
      );
    } else if ($event === 'COURSE') {
      this.courses = [];
      this.labelTitle = 'Direction';
      this.autreTitle = 'Service';
      this.libelleTitle = 'Fonction';
      this.designationTitle = 'Grade';
      this.label = true;
      this.autre = true;
      this.libelle = true;
      this.designation = false;
      this.visible = false;
      this.setupCourseColumns();
      this.courseService.index(this.user?.agent, null, null, null).subscribe((res) => {
        return this.courses = res;
      }, error => { }
      );
    } else if ($event === 'DEMANDE_CONGES') {
      this.visible = false;
      this.setupDemandeColumns();
      this.demandeService.index(this.user?.agent, 'CONGES').subscribe((res) => {
        if (res && res.length > 0) {
          this.demandes = res;
         
        }
      }, error => { }
      );
    }
  }
  addAbsence() {
    this.modalService.dismissAll();
    this.absenceService.edit = false;
    this.openModal(AbsenceAddComponent, 'xl', true, 'static', false, false, '', { edit: false })

  }
  addProgramme() {
    this.modalService.dismissAll();
    this.programmeService.edit = false;
    this.openModal(ProgrammeAddComponent, 'lg', true, 'static', false, false, '', { edit: false })

  }
  addConges(type) {
    this.modalService.dismissAll();
    this.absenceService.edit = false;
    this.openModal(CongesAddComponent, 'lg', true, 'static', false, false, '', { edit: false })

    // this.modal(CongesAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  addPresence() {
    this.modalService.dismissAll();
    this.absenceService.edit = false;
    this.openModal(AbsenceAddComponent, 'lg', true, 'static', false, false, '', { edit: false })

  }


  addCourse() {
    // this.modalService.dismissAll();
    // this.courseService.edit = false;
    // this.modal(CourseAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  showAbsence(absence) {
   this.router.navigateByUrl(`/admin/rh/demande/absence/show/${absence.list.uuid}`);
  }

  editAbsence(absence) {
    const modalRef = this.modalService.open(AbsenceAddComponent, {
          size: 'xl', centered: true, backdrop: 'static', animation: true
        })
    modalRef.componentInstance.modalRefData = { edit:true, absence: absence }
    modalRef.result.then((result: any) => {
     this.getAbsences()
    }, (reason) => {});
    
   
  }
 
  
  rejet(item) {
    Swal.fire({
      title: 'Motif du rejet',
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
          uuid: item.uuid
        }
        this.absenceService.rejete(data).subscribe((res: any) => {
          if (res.status === 'success') {
            this.updateAbsence(res.data);
            Swal.fire('', 'Le refus a été éffectuée avec succès !', 'success');
          }
        });
      }
    })
  }
  validation(item) {
    Swal.fire({
      title: 'Validation',
      text: 'Voulez-vous vraiment valider cette demande d\'absence ?',
      showCancelButton: true,
      confirmButtonText: '<i class="fas fa-check"></i> Valider',
      cancelButtonText: 'Annuler',
      confirmButtonColor: '#1bc943',
    }).then((result: any) => {
      if (result.dismiss) {

      } else {
        if (item.etatCourant.niveau != 2) {
          const data = {
            jour: null,
            uuid: item.uuid
          }
          this.absenceService.validate(data).subscribe((res: any) => {
            if (res.status === 'success') {
              this.updateAbsence(res.data);
              Swal.fire('', 'La validation a été éffectuée avec succès !', 'success');
            }
          });
        } else if (item.etatCourant.niveau == 2) {
          if (item.nbJour < this.onCalcDaysWork(item.dateD, item.dateR)) {
            Swal.fire({
              title: 'Attention le nombre de jour demandé est supérieur à la limite ',
              text: "Voulez-vous  retirer le nombre de jour exedant sur son conges annuel ?",
              showCancelButton: true,
              confirmButtonText: '<i class="fas fa-check"></i> Oui',
              cancelButtonText: 'Non',
              confirmButtonColor: '#1bc943',
            }).then((result: any) => {
              if (result.dismiss) {
                const data = {
                  jour: '',
                  uuid: item.uuid
                }
                this.absenceService.validate(data).subscribe((res: any) => {
                  if (res.status === 'success') {
                    this.updateAbsence(res.data);
                    Swal.fire('', 'La validation a été éffectuée avec succès !', 'success');
                  }
                });
              } else {
                Swal.fire({
                  text: 'Veuillez saisir le nombre de jours à retirer',
                  input: 'number',
                  showCancelButton: true,
                  cancelButtonText: 'Annuler',
                  confirmButtonText: '<i class="fas fa-check"></i> Valider',
                  confirmButtonColor: '#1bc943',
                  preConfirm: (motif) => {
                  },
                  allowOutsideClick: () => !Swal.isLoading()
                }).then((result: any) => {
                  if (result.dismiss) {
                    const data = {
                      jour: parseInt(result.value, 10),
                      uuid: item.uuid
                    }
                    this.absenceService.validate(data).subscribe((res: any) => {
                      if (res.status === 'success') {
                        this.updateAbsence(res.data);
                        Swal.fire('', 'La validation a été éffectuée avec succès !', 'success');
                      }
                    });
                  } else {
                    const data = {
                      jour: parseInt(result.value, 10),
                      uuid: item.uuid
                    }
                    this.absenceService.validate(data).subscribe((res: any) => {
                      if (res.status === 'success') {
                        this.updateAbsence(res.data);
                        Swal.fire('', 'La validation a été éffectuée avec succès !', 'success');
                      }
                    });
                  }
                })
              }
            })
          } else {
            const data = {
              jour: null,
              uuid: item.uuid
            }
            this.absenceService.validate(data).subscribe((res: any) => {
              if (res.status === 'success') {
                this.updateAbsence(res.data);
                Swal.fire('', 'La validation a été éffectuée avec succès !', 'success');
              }
            });
          }
        }
      }
    })
  }
  delete(item) {
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment supprimer cet enrégistrement ?',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: 'Supprimer <i class="fas fa-trash-alt"></i>',
      confirmButtonColor: '#d33',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        this.absenceService.delete(item.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            this.getAbsences()
            Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
          }
        });
      }
    });
  }
  onCalcDaysWork(startDate, endDate): any { // FONCTION QUI PERMET DE RETOURNER LE NOMBRE DE JOURS OUVRABLES EN DEUX DATES
    const day = moment(startDate);
    this.nbreJourAbs = 0;
    while (day.isSameOrBefore(endDate, 'day')) {
      if (day.day() !== 0 && day.day() !== 6) { this.nbreJourAbs++; }
      day.add(1, 'd');
    }
    return this.onCheckDate(startDate, endDate);
  }
  onCheckDate(debut, fin) { // CHECK POUR VOIR SI DANS UN INTERVALLE DE DATE LA PRESENCE DE JOURS FERIE
    if (this.daysFeries && this.daysFeries.length > 0) {
      this.daysFeries.forEach((item) => {
        if (new Date(item).getDay() !== 0 && new Date(item).getDay() !== 6) {
          if (new Date(item) > new Date(debut) && new Date(item) < new Date(fin)) {
            this.nbreJourAbs = this.nbreJourAbs - 1;
          } else {
            this.nbreJourAbs = this.nbreJourAbs;
          }
        }
      })
    }
    return this.nbreJourAbs;
  }


  printerAbsence(row): void {
    this.absenceService.printer('SHOW', this.currentUser.uuid, row.uuid);
  }
  printerAutorisation(row): void {
    // this.absenceService.getPrinter('AUTORISATION', this.userSession.uuid, row.uuid);
  }
  onPrinter() {
    // if(this.type === 'ABSENCE'){
    //   this.absenceService.getPrinter('LISTE',  this.user.uuid, this.filter);
    // } else if(this.type === 'CONGES') {
    //   this.congesService.getPrinter('LISTE', this.user.uuid, this.filter);
    // } else if(this.type === 'PROGRAMME') {
    //   this.programmeService.getPrinter('LISTE', this.user.uuid, this.filter);
    // } else if(this.type === 'COURSE') {
    //   this.courseService.getPrinter('LISTE', this.user.uuid, this.filter);
    // } else if(this.type === 'DEMANDE_CONGES') {
    //   this.demandeService.getPrinter('LISTE', this.user.uuid, this.filter);
    // }
  }
  onExport() {
    // if(this.type === 'ABSENCE'){
    //   this.absenceService.getExport(this.user.uuid, this.filter);
    // } else if(this.type === 'CONGES') {
    //   this.congesService.getExport(this.user.uuid, this.filter);
    // } else if(this.type === 'PROGRAMME') {
    //   this.programmeService.getExport(this.user.uuid, this.filter);
    // } else if(this.type === 'COURSE') {
    //   this.courseService.getExport(this.user.uuid, this.filter);
    // } else if(this.type === 'DEMANDE_CONGES') {
    //   this.demandeService.getExport(this.user.uuid, this.filter);
    // }
  }

 
  onEditConge(conge: Conge) {
    this.openModal(CongesAddComponent, 'xl', true, 'static', false, false, '', { edit: true, conge: conge })
    
  }
 
   onShowConge(conge: Conge) {
        this.router.navigateByUrl(`/admin/rh/demande/conges/show/${conge.uuid}`)
   }
  onDeleteConge(conge: Conge) {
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
        const deletion = this.congesService.delete(conge.uuid).subscribe((res:any) => {
          if (res.status === 'success') {
            this.getConges()
          }
        })
        this.unsubscribe.push(deletion);
      } else if (result.dismiss === Swal.DismissReason.cancel) {}
    });

  }
  

   printerConge(conge: Conge) {
    this.congesService.printer('SHOW', this.currentUser.uuid, conge.uuid);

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
    
    }, (reason) => {});
  }
  

  onGenerateImportModel() { }

  onImport() { }

  add() { }

  edit($event) {
    if (this.type === 'ABSENCE') {
      this.editAbsence($event);
    } else if (this.type === 'COURSE') {
      // this.editCourse($event);
    } else if (this.type === 'CONGES') {
      // this.editConges($event);
    } else if (this.type === 'PROGRAMME') {
      // this.editProgramme($event);
    } else if (this.type === 'DEMANDE_CONGES') {
      // this.editDemande($event);
    }
  }

  show($event) {
    if (this.type === 'ABSENCE') {
      this.showAbsence($event);
    } else if (this.type === 'COURSE') {
      // this.showCourse($event);
    } else if (this.type === 'CONGES') {
      // this.showConges($event);
    } else if (this.type === 'PROGRAMME') {
      // this.showProgramme($event);
    } else if (this.type === 'DEMANDE_CONGES') {
      // this.showDemande($event);
    }
  }

  // getDemandes() {
  //   this.demandeService.index().subscribe((res:any) => {
  //     this.demandes = res.data;
  //   })
  //   console.log("demande:", this.demandes);
  // }

  setupAbsenceColumns() {
    this.columns = [
      { field: 'reference', header: 'Référence' },
      { field: 'agent.nom', header: 'Nom' },
      { field: 'agent.prenom', header: 'Prénom' },
      { field: 'type', header: 'Type' },
      { field: 'dateD', header: 'Date début' },
      { field: 'dateR', header: 'Date retour' },
      { field: 'nbJour', header: 'Nb jours' },
      { field: 'etatCourant.libelle', header: 'État' }
    ];
  }

  setupCongesColumns() {
    this.columns = [
      { field: 'reference', header: 'Référence' },
      { field: 'agent.nom', header: 'Nom' },
      { field: 'agent.prenom', header: 'Prénom' },
      { field: 'dateD', header: 'Date début' },
      { field: 'dateR', header: 'Date retour' },
      { field: 'nbJour', header: 'Nb jours' },
      { field: 'etatCourant.libelle', header: 'État' }
    ];
  }

  setupProgrammeColumns() {
    this.columns = [
      { field: 'libelle', header: 'Libellé' },
      { field: 'annee.libelle', header: 'Année' },
      { field: 'type', header: 'Type' },
      { field: 'dateD', header: 'Date début' },
      { field: 'dateF', header: 'Date fin' }
    ];
  }

  setupCourseColumns() {
    this.columns = [
      { field: 'reference', header: 'Référence' },
      { field: 'agent.nom', header: 'Nom' },
      { field: 'agent.prenom', header: 'Prénom' },
      { field: 'motif', header: 'Motif' },
      { field: 'dateD', header: 'Date début' },
      { field: 'dateR', header: 'Date retour' },
      { field: 'etatCourant.libelle', header: 'État' }
    ];
  }

  setupDemandeColumns() {
    this.columns = [
      { field: 'reference', header: 'Référence' },
      { field: 'agent.nom', header: 'Nom' },
      { field: 'agent.prenom', header: 'Prénom' },
      { field: 'type', header: 'Type' },
      { field: 'dateD', header: 'Date début' },
      { field: 'dateR', header: 'Date retour' },
      { field: 'nbJour', header: 'Nb jours' },
      { field: 'etatCourant.libelle', header: 'État' }
    ];
  }
}
