import { Location } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Mission } from '@core/models/rh/mission';
import { Journee } from '@core/models/tresorerie/journee';
import { PaiementMission } from '@core/models/tresorerie/paiement-mission';
import { Tresorerie } from '@core/models/tresorerie/tresorerie';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FilterService } from '@core/services/other/filter.service';
import { DemandeService } from '@core/services/rh/demande.service';
import { JourneeService } from '@core/services/tresorerie/journee.service';
import { PaiementMissionService } from '@core/services/tresorerie/paiement-mission.service';
import { TresorerieService } from '@core/services/tresorerie/tresorerie.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { JourneeAddComponent } from '@pages/tresorerie/journee/journee-add/journee-add.component';
import { ChartType } from 'ng-apexcharts';
import { NgxPermissionsService } from 'ngx-permissions';
import Swal from 'sweetalert2';
import { TresorerieAddComponent } from '../tresorerie-add/tresorerie-add.component';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { ApprovisionnementAddComponent } from '@pages/tresorerie/approvisionnement/approvisionnement-add/approvisionnement-add.component';
import { MissionService } from '@core/services/rh/mission.service';
import { ApprovisionnementService } from '@core/services/tresorerie/approvisionnement.service';
import { Approvisionnement } from '@core/models/tresorerie/approvisionnement';


@Component({
  selector: 'app-tresorerie-show',
  templateUrl: './tresorerie-show.component.html',
  styleUrls: ['./tresorerie-show.component.scss']
})
export class TresorerieShowComponent {
  isLoading: boolean =false;
  breadCrumbItems!: Array<{}>;
  @Input() isChild: boolean = false;
  filterCollapsed: boolean = false;
  filterForm: FormGroup;
  graph: any;
  datas: any;
  filter: any;
  widget: any;
  currentUser: any;
  ecriture: any;
  tresorerieUuid: any;
  title: string = '';
  nbrJeuneNonIvoirienEmployeF: number = 0;
  nbrJeuneIvoirienEmployeF: number = 0;
  nbrVieuxIvoirienEmployeF: number = 0;
  nbrVieuxNonIvoirienEmployeF: number = 0;
  totalEmploisFemininI: number = 0;
  totalEmploisFemininNI: number = 0;

  totalJeuneI: number = 0;
  totalJeuneNI: number = 0;
  totalVieuxI: number = 0;
  totalVieuxNI: number = 0;
  totalEmploisI: number = 0;
  totalEmploisNI: number = 0;
  // type: string = 'DASHBOARD';
  type: string = "DASHBOARD";
  tresorerie: Tresorerie;
  journee: Journee;
  missions: Mission[] = [];
  journees: Journee[] = [];
  transactions: any[] = [];
  paiements: PaiementMission[] = [];
  historiques: PaiementMission[] = [];
  appros: Approvisionnement[] = [];
  typeRow = [];
  cards: any
  event = {
    categorie: null,
    code: null,
    count: 10,
    create: null,
    dateD: null,
    dateF: null,
    etat: null,
    max: null,
    min: null,
    name: null,
    label: null,
    libelle: null,
    autre: null,
    ordre: "ASC",
    type: "DASHBOARD",
    uuid: null
  }
  etatRow = [];
  categorieRow = [];

  // events
  public chartClicked({ event, active }: { event: MouseEvent, active: {}[] }): void {
    console.log(event, active);
  }

  public chartHovered({ event, active }: { event: MouseEvent, active: {}[] }): void {
    console.log(event, active);
  }

  rapportsES: any;
  totalA1Debit: number = 0;
  totalA1Credit: number = 0;
  totalA2Debit: number = 0;
  totalA2Credit: number = 0;
  totalA3Debit: number = 0;
  totalA3Credit: number = 0;
  annee3: number = new Date().getFullYear();
  annee2: number = this.annee3 - 1;
  annee1: number = this.annee3 - 2;
  

  constructor(
    // private router: Router,
    private location: Location,
    private modalService: NgbModal,
    private route: ActivatedRoute,
    private emitter: EmitterService,
    private filterService: FilterService,
    private journeeService: JourneeService,
    private demandeService: DemandeService,
    private tokenService: TokenStorageService,
    private tresorerieService: TresorerieService,
    private approService: ApprovisionnementService,
    private paiementService: PaiementMissionService,
    private missionService: MissionService,
    private permissionsService: NgxPermissionsService
  ) {
    const permission = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permission);
    
    const tresorerieUuid = this.route.snapshot.params['id'] || this.tresorerieService.uuid;    
    this.tresorerieService.uuid = tresorerieUuid;
    this.tresorerie = this.tresorerieService.uuid;
    // this.onFilter(this.event)
    this.tresorerieService.show(this.route.snapshot.params['id']).subscribe(res => {
      if (res) {
        this.graph = res.graph;
        this.widget = res.widget;
        this.tresorerie = res.tresorerie;
        this.transactions = res.transactions;
        this.rapportsES = res.rapportsES;
        this.rapportsES.forEach(item => {
          this.totalA1Debit += item.annee1.debit
          this.totalA1Credit += item.annee1.credit
          this.totalA2Debit += item.annee2.debit
          this.totalA2Credit += item.annee2.credit
          this.totalA3Debit += item.annee3.debit
          this.totalA3Credit += item.annee3.credit
        })

        if(this.tresorerie.type === 'BANQUE') {
          this.typeRow = [
            { label: "Tableau de bord"                  , value: "DASHBOARD" },
            { label: "Écriture prévue"                  , value: "ECRITURE_PREVUE" },
            { label: "Rapport mensuel E/S"              , value: "RAPPORT_MENSUEL" },
            { label: "Approvisionnement"                , value: "APPRO_TRESO" },
            { label: "Mission"                          , value: "MISSION" },
            { label: "Etat Comparatifs des transactions", value: "ETAT_TRANSACTION" }
          ];
        } else {
          this.typeRow = [
            { label: "Tableau de bord"                  , value: "DASHBOARD" },
            { label: "Écriture prévue"                  , value: "ECRITURE_PREVUE" },
            { label: "Rapport mensuel E/S"              , value: "RAPPORT_MENSUEL" },
            { label: "Journée"                          , value: "JOURNEE" },
            { label: "Approvisionnement"                , value: "APPRO_TRESO" },
            { label: "Mission"                          , value: "MISSION" },
            { label: "Confirmation Paiements per diem"  , value: "PAIEMENT" },
            { label: "Historique Paiements per diem"    , value: "HISTORIQUE" },
            { label: "Etat Comparatifs des transactions", value: "ETAT_TRANSACTION" }
          ];
        }
    
        if(this.tresorerie.type === 'CAISSE') {
          this.journeeService.index(this.route.snapshot.params['id'], 'EN COURS').subscribe(res => {
            if (res) {
              this.journee = res[0]
              if(!res[0]){
                Swal.fire({
                  title: 'Veuillez enregistrer une journée pour effectuer les operations de la caisse',
                  showDenyButton: false,
                  showCancelButton: false,
                  confirmButtonText: 'Ok',
                }).then((result: any) => {
                  this.tresorerieService.setTresorerie(this.tresorerie)
                  this.modal(JourneeAddComponent, 'modal-basic-title', 'lg', true, 'static')
                })
              }
            }
          })
        }
      }
    })
  }

  ngOnInit() {
    this.currentUser = this.tokenService.getDataToken();
      this.emitter.event.subscribe((data) => {
      if (data.action === 'PAIEMENT_MISSION_ADD' || data.action === 'PAIEMENT_UPDATE') {
        this.onChangeLoad('MISSION');
      }   
      if (data.action === 'PAIEMENT_VALIDE') {
        this.onChangeLoad('PAIEMENT');
      }   
         
    });
  }
   
   getTresorerie() {
    // this.tresorerieService.show(this.route.snapshot.params['id']).subscribe((res: any) => {
    //   if (res) {
    //     this.tresorerie = res.tresorerie;
    //   }
    // })
    // this.tresorerie = [];
    // this.isLoading = true;
    // this.tresorerieService.index(tresorerieService)
   }
    appendDay(journee){
      this.journee = journee
    }

  onFilter($event) {
    this.filterService.type = this.type;
    this.appros = [];
    this.filter = null;
    this.missions = [];
    this.journees = [];
    this.paiements = [];
    this.historiques = [];
    this.filterService.search($event, "tresorerie", this.route.snapshot.params['id']).subscribe(
      res => {
        this.filter = this.filterService.filter;
        if (this.type === "DASHBOARD") {
          this.datas = res.data
        } else if (this.type === "ECRITURE_PREVUE") {
          this.datas = res.data;
          this.getEcriture(this.datas)
          console.log("data ecriture",res.data);
        } else if (this.type === "RAPPORT_MENSUEL") {
          this.datas = res.data;
        } else if (this.type === "PAIEMENT") {
          this.paiements = res.data;
        } else if (this.type === "HISTORIQUE") {
          this.historiques = res.data;
        } else if (this.type === "MISSION") {
          this.missions = res.data;
        } else if (this.type === "JOURNNEE") {
          this.journees = res.data;
        } else if (this.type === "APPRO_TRESO") {
          this.appros = res.data;
        }
      },
      err => { }
    );
  }


  getEcriture(row) {

    this.cards = [
        { label: 'Total Factures', sub: 'Total', value: row?.ecriture?.facture?.all?.nombre, montant: row?.ecriture?.facture?.all?.montant, icon: 'ri-file-text-fill', color: '#3C44B2', bg: 'linear-gradient(135deg, #ECEEF7 0%, #ECEEF7 100%)' },
        { label: 'Factures Payées', sub: 'Payées', value: row?.ecriture?.facture?.paye?.nombre, montant: row?.ecriture?.facture?.paye?.montant, icon: 'ri-file-text-fill', color: '#1BC943', bg: 'linear-gradient(135deg, #E5F9EC 0%, #E5F9EC 100%)' },
        { label: 'En cours de paiement', sub: 'À approuver', value: row?.ecriture?.facture?.encours?.nombre, montant: row?.ecriture?.facture?.encours?.montant, icon: 'ri-file-text-fill', color: '#4191FF', bg: 'linear-gradient(135deg, #EAF6FF 0%, #EAF6FF 100%)' },
        { label: 'Factures à Payer', sub: 'À payer', value: row?.ecriture?.facture?.reste?.nombre, montant: row?.ecriture?.facture?.reste?.montant, icon: 'ri-file-text-fill', color: '#F4772F', bg: 'linear-gradient(135deg, #FFFBF2 0%, #FFFBF2 100%)' },
        { label: 'Débit', value: row?.ecriture?.debit, montant: row?.ecriture?.debit, icon: 'ri-arrow-down-line', color: '#d41717', bg: 'linear-gradient(135deg, #FFF5F6 0%, #FFF5F6 100%)' },
        { label: 'Crédit', value: row?.ecriture?.credit, montant: row?.ecriture?.credit, icon: 'ri-arrow-up-line', color: '#1BC943', bg: 'linear-gradient(135deg, #E5F9EC 0%, #E5F9EC 100%)' },
        { label: 'Solde actuel', value: row?.ecriture?.soldeActuel, montant: row?.ecriture?.soldeActuel, icon: 'ri-wallet-fill', color: '#4191FF', bg: 'linear-gradient(135deg, #EAF6FF 0%, #EAF6FF 100%)' },
        { label: 'Solde futur', value: row?.ecriture?.soldeFuture, montant: row?.ecriture?.soldeFuture, icon: 'ri-wallet-fill', color: '#3C44B2', bg: 'linear-gradient(135deg, #ECEEF7 0%, #ECEEF7 100%)' }
      ];

  }
  onChangeLoad($event) {
    this.type = $event;
    this.event.type = $event;

    if ($event === "DASHBOARD" || $event === "ECRITURE_PREVUE" || $event === "RAPPORT_MENSUEL") {
      this.onFilter(this.event);
    } else if ($event === "PAIEMENT") {
      this.paiementService.index(this.route.snapshot.params['id'], null, null, 'ATTENTE').subscribe(
        res => {
          this.paiements = res;
          return this.paiements;
        },
        error => { }
      );
    } else if ($event === "HISTORIQUE") {
      this.paiementService.index(this.route.snapshot.params['id'], null, null, 'VALIDE').subscribe(
        res => {
          this.historiques = res;
          return this.historiques;
        },
        
        error => { }
      );
    } else if ($event === "MISSION") {      
      this.missionService.index(null,null,null,null,null,null,null,null,null,'VALIDE',this.route.snapshot.params['id']).subscribe(
        res => {
           this.missions = res;
          return this.missions;
        },
        error => { }
      );
    } else if ($event === "JOURNEE") {
      this.journeeService.index(this.route.snapshot.params['id'], null).subscribe(
        res => {
          this.journees = res;
          return this.journees;
        },
        error => { }
      );
    } else if ($event === "APPRO_TRESO") {
      this.approService.index(this.route.snapshot.params['id']).subscribe(
        res => {
          this.appros = res;
          return this.appros;
        },
        error => { }
      );
    }
  }


  addApprovisionnement() {
    this.journeeService.setJournee(this.journee)
    this.tresorerieService.setTresorerie(this.tresorerie)
    this.modal(ApprovisionnementAddComponent, 'modal-basic-title', 'xl', true, 'static')
  }
  addJournee() {
    this.tresorerieService.setTresorerie(this.tresorerie)
    this.modal(JourneeAddComponent, 'modal-basic-title', 'lg', true, 'static')
  }

  modal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
      if(result == 'new') {}
    }, (reason) => {});
  }

  // back() {
  //   this._location.back();
  // }


  edit(row) {
    // Implémenter la logique d'édition ici, par exemple ouvrir un modal ou naviguer vers une page d'édition
    // Exemple :
    // this.router.navigate(['/pages/tresorerie/tresorerie/edit', item.uuid]);
    this.tresorerieService.setTresorerie(row);
    this.tresorerieService.edit = true;
    this.modal(TresorerieAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }

  printerTresorerie(tresorerie: Tresorerie) {
    this.tresorerieService.printer("SHOW", this.currentUser.uuid, tresorerie.uuid);
  }

  goBack() {
    this.location.back();
  }

  // printerTresorerie(row): void {
  //   this.tresorerieService.getPrinter('SHOW', this.userSession.uuid, row.uuid);
  // }

  // edit(row) {
  //   this.tresorerieService.setTresorerie(row);
  //   this.tresorerieService.edit = true;
  //   this.modal(TresorerieAddComponent,'modal-basic-title', 'xl', true, 'static');
  // }

  delete(item?, url?, service?) {
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment supprimer cet enrégistrement ?',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="fas fa-trash-alt"></i> Supprimer',
      confirmButtonColor: '#d33',
    }).then((willDelete) => {
      if (!willDelete.dismiss) {
        this.tresorerieService.delete(item.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            Swal.fire(
              '',
              'La suppression a été éffectuée avec succès !',
              'success'
            );
            // Vous pouvez ajouter ici une logique pour mettre à jour la vue ou rediriger l'utilisateur
          }
        });
      }
    });
  }

  onAdd() {}
}
