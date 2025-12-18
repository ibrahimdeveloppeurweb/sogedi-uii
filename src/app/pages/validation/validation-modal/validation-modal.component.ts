import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { Conge } from '@core/models/rh/conge';
import { AuthenticationService } from '@core/services/auth/auth.service';
import { BudgetService } from '@core/services/budget/budget.service';
import { AvenantDmcService } from '@core/services/dmc/avenant.service';
import { CautionService } from '@core/services/dmc/caution.service';
import { ContratMarcheService } from '@core/services/dmc/contrat-marche.service';
import { DaoService } from '@core/services/dmc/dao.service';
import { DevisQuantitatifService } from '@core/services/dmc/devis-quantitatif.service';
import { DqService } from '@core/services/dmc/dq.service';
import { OsService } from '@core/services/dmc/os.service';
import { PaiementDmcService } from '@core/services/dmc/paiement.service';
import { PlanningMarcheService } from '@core/services/dmc/planning-marche.service';
import { PlanningProjetService } from '@core/services/dmc/planning-projet.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { ArreteService } from '@core/services/indemnisation/arrete.service';
import { BeneficiaireService } from '@core/services/indemnisation/beneficiaire.service';
import { BienService } from '@core/services/indemnisation/bien.service';
import { CompensationService } from '@core/services/indemnisation/compensation.service';
import { DeclassementService } from '@core/services/indemnisation/declassement.service';
import { DossierIndemmnisationService } from '@core/services/indemnisation/dossier.service';
import { EpService } from '@core/services/indemnisation/ep.service';
import { ParService } from '@core/services/indemnisation/par.service';
import { ValorisationService } from '@core/services/indemnisation/valorisation.service';
import { RecueilBesoinService } from '@core/services/moyens-generaux/recueil-besoin.service';
import { FilterService } from '@core/services/other/filter.service';
import { DevisService } from '@core/services/parc-auto/devis.service';
import { RapportParcAutoService } from '@core/services/parc-auto/rapport.service';
import { ReparationService } from '@core/services/parc-auto/reparation.service';
import { AttachementProjetService } from '@core/services/projet/attachement-projet.service';
import { AvenantProjetService } from '@core/services/projet/avenant.service';
import { ConstatService } from '@core/services/projet/constat.service';
import { DecompteService } from '@core/services/projet/decompte.service';
import { DossierPaiementService } from '@core/services/projet/dossier.service';
import { FactureProjetService } from '@core/services/projet/facture-projet.service';
import { PlanningExecutionService } from '@core/services/projet/planning-execution.service';
import { PvExecutionService } from '@core/services/projet/pv-execution.service';
import { RapportProjetService } from '@core/services/projet/rapport.service';
import { AbsenceService } from '@core/services/rh/absence.service';
import { CongeService } from '@core/services/rh/conge.service';
import { ContratService } from '@core/services/rh/contrat.service';
import { CourseService } from '@core/services/rh/course.service';
import { DemandeService } from '@core/services/rh/demande.service';
import { EvaluationService } from '@core/services/rh/evaluation.service';
import { MissionService } from '@core/services/rh/mission.service';
import { OptionPlanificationService } from '@core/services/rh/option-planification.service';
import { PlanningService } from '@core/services/rh/planning.service';
import { ProgrammeRhService } from '@core/services/rh/programme-rh.service';
import { ProlongementService } from '@core/services/rh/prolongement.service';
import { AvenantSapModService } from '@core/services/sap-mod/avenant.service';
import { FacturationModService } from '@core/services/sap-mod/facturation-mod.service';
import { PlanningSapModService } from '@core/services/sap-mod/planning.service';
import { CommandeService } from '@core/services/tiers/commande.service';
import { ContratTiersService } from '@core/services/tiers/contrat.service';
import { DemandeCotationService } from '@core/services/tiers/demande-cotation.service';
import { DemandeTiersService } from '@core/services/tiers/demande.service';
import { DevisTiersService } from '@core/services/tiers/devis.service';
import { PaiementTiersService } from '@core/services/tiers/paiement-tiers.service';
import { ReceptionService } from '@core/services/tiers/reception.service';
import { PaiementTresorerieService } from '@core/services/tresorerie/paiement.service';
import { environment } from '@env/environment';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { BesoinShowComponent } from '@pages/besoin/besoin/besoin-show/besoin-show.component';
import { ContratListComponent } from '@pages/fournisseur/contrat/contrat-list/contrat-list.component';
import { ContratShowComponent } from '@pages/rh/agent/contrat/contrat-show/contrat-show.component';
import { CongesValidateComponent } from '@pages/rh/demande/conges/conges-validate/conges-validate.component';
import { MissionValidationComponent } from '@pages/rh/mission/mission-validation/mission-validation.component';
import moment from 'moment';
import { NgxPermissionsService } from 'ngx-permissions';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-validation-modal',
  templateUrl: './validation-modal.component.html',
  styleUrl: './validation-modal.component.scss'
})
export class ValidationModalComponent implements OnInit {
  nbreJourAbs: any;
  token: string = '';
  daysFeries: any[];
  modalRefDatas: any[] = [];
  modalRefTitle: string = '';
  modalRefServiceKey: string = '';
  publicUrl = environment.publicUrl;

  constructor(
    // Services de base
    private router: Router,
    private modalService: NgbModal,
    private modale: NgbActiveModal,
    private filterService: FilterService,
    private emitterService: EmitterService,
    private tokenService: TokenStorageService,
    private authService: AuthenticationService,
    // private permissionsService: NgxPermissionsService,
    // Services de données principales
    private dqService: DqService,
    private osService: OsService,
    private epService: EpService,
    private daoService: DaoService,
    private parService: ParService,
    private bienService: BienService,
    private devisService: DevisService,
    private congeService: CongeService,
    private budgetService: BudgetService,
    private courseService: CourseService,
    private arreteService: ArreteService,
    private missionService: MissionService,
    private absenceService: AbsenceService,
    private demandeService: DemandeService,
    private contratService: ContratService,
    private cautionService: CautionService,
    private constatService: ConstatService,
    private decompteService: DecompteService,
    private commandeService: CommandeService,
    private planningService: PlanningService,
    private receptionService: ReceptionService,
    private reparationService: ReparationService,
    private devisTiersService: DevisTiersService,
    private evaluationService: EvaluationService,
    private avenantDmcService: AvenantDmcService,
    private pvExecutionService: PvExecutionService,
    private paiementDmcService: PaiementDmcService,
    private contratTiersService: ContratTiersService,
    private demandeTiersService: DemandeTiersService,
    private planificationService: ProgrammeRhService,
    private prolongementService: ProlongementService,
    private beneficiaireService: BeneficiaireService,
    private valorisationService: ValorisationService,
    private compensationService: CompensationService,
    private declassementService: DeclassementService,
    private optionService: OptionPlanificationService,
    private facturationService: FacturationModService,
    private contratMarcheService: ContratMarcheService,
    private avenantProjetService: AvenantProjetService,
    private avenantSapModService: AvenantSapModService,
    private paiementTiersService: PaiementTiersService,
    private rapportProjetService: RapportProjetService,
    private factureProjetService: FactureProjetService,
    private dossierProjetService: DossierPaiementService,
    private planningProjetService: PlanningProjetService,
    private planningSapModService: PlanningSapModService,
    private planningMarcheService: PlanningMarcheService,
    private rapportParcAutoService: RapportParcAutoService,
    private demandeCotationService: DemandeCotationService,
    private devisQuantitatifService: DevisQuantitatifService,
    private planningExecutionService: PlanningExecutionService,
    private attachementProjetService: AttachementProjetService,
    private paiementTresorerieService: PaiementTresorerieService,
    private dossierIndemmnisationService: DossierIndemmnisationService,
    private besoinService: RecueilBesoinService
  ) {
    // this.token = this.tokenService.getDataToken();
    // const permission = this.tokenService.getPermissionToken();
    // this.permissionsService.loadPermissions(permission);
  }


  ngOnInit(): void {
     console.log('target', this.modalRefServiceKey)
    console.log("Data => ", this.modalRefDatas);
    console.log("modalRefServiceKey => ", this.modalRefServiceKey);
    this.daysFeries = DateHelperService.onGetJoursFeries(new Date().getFullYear());
  }

  getCode(data: any) {
    return data?.list ? data?.list?.code : data?.code;
  }

  getLibelle(data: any): string {
    const target = data?.list || data;
    return (target?.libelle || target?.name || target?.nom || target?.title || 'N/A');
  }

  getTypesLabel(data: any): string {
    const target = data?.list;
    const type = target?.type;

    if (type === 'SPONTANEE') return 'NON PLANIFIÉE';
    if (type === 'PLANIFIE') return 'PLANIFIÉE';

    return 'TYPE INDEFINI';
  }

  getTotalQte(item: { options?: Array<{ qte?: number }> } | null | undefined): number {
  const opts = item?.options ?? [];
  return opts.reduce((acc, cur) => acc + (Number(cur?.qte) || 0), 0);
}

  getTypesBadge(data: any): string {
    const target = data?.list;
    const type = target?.type;

    if (type === 'SPONTANEE') return 'warning';
    if (type === 'PLANIFIE') return 'success';

    return 'dark';
  }

  getStatusColor(status: any): string {
    if (status === 'REJETE') return 'danger';
    if (status === 'VALIDE') return 'success';
    if (status === 'ATTENTE' || status === 'ATTENTE' || status === 'EN_ATTENTE') return 'warning';

    return 'dark';
  }


  getStatusLabel(data: any): string {
    const target = data?.list || data;
    const etat = target?.etat;

    if (etat === 'EN COURS') return 'EN COURS';
    if (etat === 'VALIDE') return 'VALIDÉ(E)';
    if (etat === 'EN ATTENTE' || etat === 'ATTENTE' || etat === 'EN_ATTENTE') return 'EN ATTENTE DE VALIDATION';
    if (etat === 'ANNULEE' || etat === 'ANNULE' || etat === 'ANNULER') return 'ANNULÉ(E)';

    return 'STATUS INDEFINI';
  }

  getEtatColor(data: any): string {
    const target = data?.list || data;
    const etat = target?.etat;

    if (etat === 'EN COURS') return 'info';
    if (etat === 'VALIDE') return 'success';
    if (etat === 'EN ATTENTE' || etat === 'ATTENTE' || etat === 'EN_ATTENTE') return 'warning';
    if (etat === 'ANNULEE' || etat === 'ANNULE' || etat === 'ANNULER') return 'danger';

    return 'dark';
  }


  getEtatLabel(data: any): string {
    const target = data?.list || data;
    const etat = target?.etat;

    if (etat === 'EN COURS') return 'EN COURS';
    if (etat === 'VALIDE') return 'VALIDÉ(E)';
    if (etat === 'EN ATTENTE' || etat === 'ATTENTE' || etat === 'EN_ATTENTE') return 'EN ATTENTE DE VALIDATION';
    if (etat === 'ANNULEE' || etat === 'ANNULE' || etat === 'ANNULER') return 'ANNULÉ(E)';

    return 'STATUS INDEFINI';
  }

  getCreatedAt(data: any) {
    const target = data?.list || data;
    return target?.createdAt ? target?.createdAt : ''
  }

  getCreatedBy(data: any): any {
    const target = data?.list || data;
    return target?.created || target?.create || target?.createBy || target?.createdBy || '';
  }

  insertLineBreak(text: string): string {
    // Découpe le texte en mots
    const words = text.split(' ');
    const result: string[] = [];

    for (let i = 0; i < words.length; i += 5) {
      // Regroupe par tranche de 10 mots et ajoute <br>
      result.push(words.slice(i, i + 10).join(' '));
    }

    return result.join('<br>');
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
    this.daysFeries.forEach((item) => {
      if (new Date(item).getDay() !== 0 && new Date(item).getDay() !== 6) {
        if (new Date(item) > new Date(debut) && new Date(item) < new Date(fin)) {
          this.nbreJourAbs = this.nbreJourAbs - 1;
        } else {
          this.nbreJourAbs = this.nbreJourAbs;
        }
      }
    })
    return this.nbreJourAbs;
  }

  private getServiceMapping(): { [key: string]: { service: any, widgetKey: string, itemName: string } } {
    return {
      'absence': { service: this.absenceService, widgetKey: 'absence', itemName: 'cette absence' },
      'attachP': { service: this.attachementProjetService, widgetKey: 'attachP', itemName: 'cet attachement projet' },
      'avenantProjet': { service: this.avenantProjetService, widgetKey: 'avenantProjet', itemName: 'cet avenant projet' },
      'beneficiaires': { service: this.beneficiaireService, widgetKey: 'beneficiaires', itemName: 'ce bénéficiaire' },
      'biens': { service: this.bienService, widgetKey: 'biens', itemName: 'ce bien' },
      'budget': { service: this.budgetService, widgetKey: 'budget', itemName: 'ce budget' },
      'caution': { service: this.cautionService, widgetKey: 'caution', itemName: 'cette caution' },
      'commande': { service: this.commandeService, widgetKey: 'commande', itemName: 'cette commande' },
      'compensations': { service: this.compensationService, widgetKey: 'compensations', itemName: 'cette compensation' },
      'conges': { service: this.congeService, widgetKey: 'conges', itemName: 'ce congé' },
      'constat': { service: this.constatService, widgetKey: 'constat', itemName: 'ce constat' },
      'contrat': { service: this.contratService, widgetKey: 'contrat', itemName: 'ce contrat' },
      'contratM': { service: this.contratMarcheService, widgetKey: 'contratM', itemName: 'ce contrat marché' },
      'course': { service: this.courseService, widgetKey: 'course', itemName: 'cette course' },
      'dao': { service: this.daoService, widgetKey: 'dao', itemName: 'cette DAO' },
      'declassement': { service: this.declassementService, widgetKey: 'declassement', itemName: 'ce déclassement' },
      'decompte': { service: this.decompteService, widgetKey: 'decompte', itemName: 'ce décompte' },
      'devis': { service: this.devisService, widgetKey: 'devis', itemName: 'ce devis' },
      'devisTiers': { service: this.devisTiersService, widgetKey: 'devisTiers', itemName: 'ce devis tiers' },
      'dossier': { service: this.dossierProjetService, widgetKey: 'dossier', itemName: 'ce dossier' },
      'dqProjet': { service: this.dqService, widgetKey: 'dqProjet', itemName: 'cette DQ projet' },
      'evaluation': { service: this.evaluationService, widgetKey: 'evaluation', itemName: 'cette évaluation' },
      'facturesP': { service: this.factureProjetService, widgetKey: 'facturesP', itemName: 'cette facture projet' },
      'indemnisations': { service: this.dossierIndemmnisationService, widgetKey: 'indemnisations', itemName: 'cette indemnisation' },
      'mission': { service: this.missionService, widgetKey: 'mission', itemName: 'cette mission' },
      'os': { service: this.osService, widgetKey: 'os', itemName: 'cet ordre de service' },
      'paiementsP': { service: this.paiementTresorerieService, widgetKey: 'paiementsP', itemName: 'ce paiement projet' },
      'plMi': { service: this.planningService, widgetKey: 'plMi', itemName: 'ce plan de mission' },
      'plCon': { service: this.planificationService, widgetKey: 'plCon', itemName: 'cette planification de congés' },
      'planningBudget': { service: this.planningSapModService, widgetKey: 'planningBudget', itemName: 'ce planning budgétaire' },
      'planningDqeP': { service: this.planningProjetService, widgetKey: 'planningDqeP', itemName: 'ce planning projet' },
      'programmes': { service: this.planificationService, widgetKey: 'programmes', itemName: 'ce programme MOD' },
      'prolongements': { service: this.prolongementService, widgetKey: 'prolongements', itemName: 'ce prolongement' },
      'pvAteliers': { service: this.pvExecutionService, widgetKey: 'pvAteliers', itemName: 'ce PV d\'atelier' },
      'pvReceptionDefinitives': { service: this.pvExecutionService, widgetKey: 'pvReceptionDefinitives', itemName: 'ce PV de réception définitive' },
      'pvReceptionPartielles': { service: this.pvExecutionService, widgetKey: 'pvReceptionPartielles', itemName: 'ce PV de réception partielle' },
      'pvReceptionProvisoires': { service: this.pvExecutionService, widgetKey: 'pvReceptionProvisoires', itemName: 'ce PV de réception provisoire' },
      'pvReunions': { service: this.pvExecutionService, widgetKey: 'pvReunions', itemName: 'ce PV de réunion' },
      'pvSeminaires': { service: this.pvExecutionService, widgetKey: 'pvSeminaires', itemName: 'ce PV de séminaire' },
      'pvVisites': { service: this.pvExecutionService, widgetKey: 'pvVisites', itemName: 'ce PV de visite' },
      'rapportsM': { service: this.rapportParcAutoService, widgetKey: 'rapportsM', itemName: 'ce rapport de mission' },
      'rapportP': { service: this.rapportProjetService, widgetKey: 'rapportP', itemName: 'ce rapport projet' },
      'reception': { service: this.receptionService, widgetKey: 'reception', itemName: 'cette réception' },
      'valorisations': { service: this.valorisationService, widgetKey: 'valorisations', itemName: 'cette valorisation' },
      'cotation': { service: this.demandeCotationService, widgetKey: 'cotation', itemName: 'cette demande de cotation' },
      'plan': { service: this.planningMarcheService, widgetKey: 'plan', itemName: 'ce plan d\'offre' },
      'dq': { service: this.devisQuantitatifService, widgetKey: 'dq', itemName: 'ce devis quantitatif' },
      'arrete': { service: this.arreteService, widgetKey: 'arrete', itemName: 'cet arrêté' },
      'ep': { service: this.epService, widgetKey: 'ep', itemName: 'cet état de paiement' },
      'facturations': { service: this.facturationService, widgetKey: 'facturations', itemName: 'cette facturation SAPMOD' },
      'autresPv': { service: this.pvExecutionService, widgetKey: 'autresPv', itemName: 'cet autre PV' },
      'besoinsM': { service: this.besoinService, widgetKey: 'besoinsM', itemName: 'cette demande de besoin ' }
    };
  }

  onShow(data: any) {
    const target = data?.list ? data?.list : data;
    const uuid = data?.list?.uuid ? data?.list?.uuid : data?.uuid;
   
    if (this.modalRefServiceKey === 'mission') {
      this.onClose();
      this.router.navigateByUrl(`/admin/rh/missions/show/${uuid}`);
    } else if (this.modalRefServiceKey === 'conges') {
      this.onClose();
      this.router.navigateByUrl(`/admin/rh/demande/conges/show/${uuid}`)
    } else if (this.modalRefServiceKey === 'absence') {
      this.onClose();
      this.router.navigateByUrl(`/admin/rh/demande/absence/show/${uuid}`)
    } else if (this.modalRefServiceKey === 'besoinsM') {
        this.besoinService.setBesoin(data);
        this.besoinService.setInterface("GESTION");
        this.onClose();
      const modalRef = this.modalService?.open(BesoinShowComponent,
        { size: 'xl', centered: true, backdrop: 'static', animation: true }
      );
      modalRef.componentInstance.modalRefData = { contrat: target };
      modalRef.result.then(
        (result: any) => {
          if (result === "new") { }
        },
        (reason) => { }
      );
    }else if (this.modalRefServiceKey === 'contrat') {
 
      const modalRef = this.modalService?.open(ContratShowComponent,
        { size: 'xl', centered: true, backdrop: 'static', animation: true }
      );
      modalRef.componentInstance.modalRefData = { contrat: target };
      modalRef.result.then(
        (result: any) => {
          if (result === "new") { }
        },
        (reason) => { }
      );
    }
  }

 onValiderConge(conge: Conge) {
     this.modale.dismiss('Close');
      this.openModal(CongesValidateComponent, 'xl', true, 'static', false, false, '', { edit: true, conge: conge })
  }

  onValidate(data: any) {
    const target = data?.list || data;
    const uuid = target?.uuid;

    if (!uuid) {
      Swal.fire('Erreur', 'UUID non trouvé pour cet élément', 'error');
      return;
    }

   
    
    const serviceMapping = this.getServiceMapping();
    const mapping = serviceMapping[this.modalRefServiceKey];

    console.log('data', data)
    console.log('datmappinga', mapping)
    console.log('modalRefServiceKey', serviceMapping)

    if (!mapping) {
      Swal.fire('Erreur', `Service non trouvé pour la clé: ${this.modalRefServiceKey}`, 'error');
      return;
    }

    //  MIS POUR AFFICHER LE FORMULAIRE POUR METTRE LA LIGNE BUDGÉTAIRE
    if (this.modalRefServiceKey === 'mission' && data?.list.libelle === 'DAFC') {
        this.modalService.open(MissionValidationComponent, {
          size: 'xl', centered: true, animation: true, backdrop: 'static', windowClass: 'modal'
        })
        this.missionService.uuid = data?.uuid;  
        this.missionService.edit = false;   
        // modalRef.componentInstance.uuid = data?.uuid;     
    } else {
      this.showValidationDialog(
        mapping.itemName,
        () => this.validateItem(uuid, mapping.service, mapping.widgetKey),
        () => this.onReject(data)
      );
    }



  }

  onReject(data: any) {
    const target = data?.list || data;
    const uuid = target?.uuid;

    if (!uuid) {
      Swal.fire('Erreur', 'UUID non trouvé pour cet élément', 'error');
      return;
    }

    const serviceMapping = this.getServiceMapping();
    const mapping = serviceMapping[this.modalRefServiceKey];

    if (!mapping) {
      Swal.fire('Erreur', `Service non trouvé pour la clé: ${this.modalRefServiceKey}`, 'error');
      return;
    }

    this.showRejectDialog(uuid, mapping.service, mapping.widgetKey, mapping.itemName);
  }

  private showValidationDialog(itemName: string, onConfirm: () => void, onReject: () => void) {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: 'btn btn-success',
        cancelButton: 'btn btn-danger',
        denyButton: 'btn btn-dark mx-1'
      },
      buttonsStyling: false
    });

    swalWithBootstrapButtons.fire({
      title: 'Validation',
      icon: 'question',
      text: `Voulez-vous valider ou rejeter ${itemName} ?`,
      showCancelButton: true,
      showDenyButton: true,
      showCloseButton: true,
      confirmButtonText: '<i class="ri-check-double-line"></i> Valider',
      cancelButtonText: '<i class="ri-close-line"></i> Rejeter',
      denyButtonText: '<i class="fas fa-times"></i> Annuler',
      confirmButtonColor: '#1bc943',
      cancelButtonColor: '#ffc107',
      denyButtonColor: '#6c757d',
    }).then((result: any) => {
      if (result.isConfirmed) {
        // Bouton Valider cliqué
        onConfirm();
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        // Bouton Rejeter cliqué
        onReject();
      } else if (result.isDenied) {
        // Bouton Annuler cliqué - ne rien faire, juste fermer
        console.log('Action annulée par l\'utilisateur');
      }
      // Si result.dismiss === Swal.DismissReason.backdrop ou autre - ne rien faire
    });
  }

  private showRejectDialog(uuid: string, service: any, widgetProperty: string, itemName: string) {
    Swal.fire({
      title: 'Motif de rejet',
      input: 'textarea',
      inputAttributes: {
        autocapitalize: 'off',
        placeholder: 'Veuillez préciser le motif de votre refus'
      },
      showCancelButton: true,
      cancelButtonText: ' <i class="ri-close-line"></i> Annuler',
      confirmButtonText: '<i class="ri-mail-close-line"></i> Rejeter',
      confirmButtonColor: 'red',
      allowOutsideClick: () => !Swal.isLoading()
    }).then((result: any) => {
      if (result.value) {
        const data = {
          motif: result.value,
          uuid: uuid
        };

        service.rejete(data).subscribe((res: any) => {
          if (res.status === 'success') {
            // Mettre à jour les données du modal
            this.updateModalData(uuid);

            Swal.fire('', `Refus de ${itemName} effectué avec succès !`, 'success');
          } else {
            Swal.fire('Erreur', 'Une erreur est survenue lors du rejet', 'error');
          }
        }, (error) => {
          Swal.fire('Erreur', 'Une erreur est survenue lors du rejet', 'error');
        });
      }
    });
  }

  private validateItem(uuid: string, service: any, widgetProperty: string) {
    const data = {
      jour: null,
      uuid: uuid
    };

    service.validate(data).subscribe((res: any) => {
      if (res.status === 'success') {
        // Mettre à jour les données du modal
        // this.modal
        this.updateModalData(uuid);
        Swal.fire('', 'Validation effectuée avec succès !', 'success');
      } else {
        Swal.fire('Erreur', 'Une erreur est survenue lors de la validation', 'error');
      }
    }, (error) => {
      Swal.fire('Erreur', 'Une erreur est survenue lors de la validation', 'error');
    });
  }

  private updateModalData(uuid: string) {
    const index = this.modalRefDatas.findIndex(item => {
      const target = item?.list || item;
      return target?.uuid === uuid;
    });

    if (index !== -1) {
      this.modalRefDatas.splice(index, 1);
    }

    // Fermer le modal si plus d'éléments
    if (this.modalRefDatas.length === 0) {
      setTimeout(() => {
        this.onClose('Success');
      }, 1500);
    }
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
      if (result === 'Success') {
      }
    }, (reason) => { });
  }

  onClose(action?) {
    this.modale.close(action);
  }
}
