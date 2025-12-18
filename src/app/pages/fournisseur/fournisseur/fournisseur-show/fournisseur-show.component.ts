// import { DemandePrix } from '@core/models/tiers/demande-prix';
// //import { DemandeService } from '@core/services/rh/demande.service';
// import { Router, ActivatedRoute } from '@angular/router';
// // import { ThemeOptions } from '@theme-options';
// import { FormGroup } from '@angular/forms';
// // import { Globals } from '@theme/shared/utils/globals';
// import { Categorie } from '@core/models/tiers/categorie';
// import Swal from 'sweetalert2/dist/sweetalert2.js';

// import { CommandeService } from '@core/services/tiers/commande.service';
// import { CommandAddComponent } from '../../commande/command-add/command-add.component';
// import { OrdreService } from '@core/services/tiers/ordre.service';
// import { OrdreAddComponent } from '../../ordre/ordre-add/ordre-add.component';
// import { LivraisonService } from '@core/services/tiers/livraison.service';
// import { LivraisonAddComponent } from '../../livraison/livraison-add/livraison-add.component';
// import { ContratService } from '@core/services/tiers/contrat.service';
// import { ContratAddComponent } from '../../contrat/contrat-add/contrat-add.component';
// import { BordereauPrixService } from '@core/services/tiers/bordereau-prix.service';
// import { BordereauPrixAddComponent } from '../../bordereau-prix/bordereau-prix-add/bordereau-prix-add.component';
// import { DemandeAddComponent } from '../../demande/demande-add/demande-add.component';
// import { DemandeCotationService } from '@core/services/tiers/demande-cotation.service';
// import { OsAddComponent } from '@pages/dmc/marche/contrat/os/os-add/os-add.component';
// import { OsShowComponent } from '@pages/dmc/marche/contrat/os/os-show/os-show.component';
// import { OsService } from '@core/services/dmc/os.service';
// import { ReceptionAddComponent } from '../../reception/reception-add/reception-add.component';
// import { ReceptionService } from '@core/services/tiers/reception.service';
// import { Reception } from '@core/models/tiers/reception';
// import { Certificat } from '@core/models/tiers/certificat';
// import { CertificatService } from '@core/services/tiers/certificat.service';
// import { FactureAddComponent } from '../../facture/facture-add/facture-add.component';
// import { FactureService } from '@core/services/tiers/facture.service';
// import { Facture } from '@core/models/sapmod/facture';
// import { Projet } from '@core/models/projet/projet';
// import { ProjetService } from '@core/services/projet/projet.service';
// import { ContratMarcheService } from '@core/services/dmc/contrat-marche.service';
// import { ContratMarche } from '@core/models/dmc/contrat-marche';
// import { NgxPermissionsService } from 'ngx-permissions';
// import { BordereauPrix } from '@core/models/tiers/bordereau-prix';
// import { FilterService } from '@core/services/other/filter.service';
// import { PaiementTiersService } from '@core/services/tiers/paiement-tiers.service';
// import { PaiementAddComponent } from '../../paiement/paiement-add/paiement-add.component';
// import { Paiement } from '@core/models/tiers/paiement';
// import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
// import { DevisTiersService } from '@core/services/tiers/devis.service';
import { Location } from '@angular/common';
import { Component, ElementRef, OnInit, ViewChild, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ContratMarche } from '@core/models/dmc/contrat-marche';
import { Projet } from '@core/models/projet/projet';
import { Categorie } from '@core/models/rh/categorie';
import { Facture } from '@core/models/sapmod/facture';
import { BordereauPrix } from '@core/models/tiers/bordereau-prix';
import { Certificat } from '@core/models/tiers/certificat';
import { DemandePrix } from '@core/models/tiers/demande-prix';
import { Fournisseur } from '@core/models/tiers/fournisseur';
import { Reception } from '@core/models/tiers/reception';
import { Paiement } from '@core/models/tresorerie/paiement';
import { ContratMarcheService } from '@core/services/dmc/contrat-marche.service';
import { OsService } from '@core/services/dmc/os.service';
import { FilterService } from '@core/services/other/filter.service';
import { ProjetService } from '@core/services/projet/projet.service';
import { ContratService } from '@core/services/rh/contrat.service';
import { BordereauPrixService } from '@core/services/tiers/bordereau-prix.service';
import { CertificatService } from '@core/services/tiers/certificat.service';
import { CommandeService } from '@core/services/tiers/commande.service';
import { DemandeCotationService } from '@core/services/tiers/demande-cotation.service';
import { DevisTiersService } from '@core/services/tiers/devis.service';
import { FactureService } from '@core/services/tiers/facture.service';
import { FournisseurService } from '@core/services/tiers/fournisseur.service'
import { PaiementTiersService } from '@core/services/tiers/paiement-tiers.service';
import { ReceptionService } from '@core/services/tiers/reception.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import Swal from 'sweetalert2';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { DevisAddComponent } from '../../devis/devis-add/devis-add.component';
import { DemandeAddComponent } from '@pages/fournisseur/demande/demande-add/demande-add.component';
import { CommandAddComponent } from '@pages/fournisseur/commande/command-add/command-add.component';
import { FactureAddComponent } from '@pages/fournisseur/facture/facture-add/facture-add.component';
import { OrdreAddComponent } from '@pages/fournisseur/ordre/ordre-add/ordre-add.component';
import { ReceptionAddComponent } from '@pages/fournisseur/reception/reception-add/reception-add.component';
import { PaiementAddComponent } from '@pages/fournisseur/paiement/paiement-add/paiement-add.component';
import { Commande } from '@core/models/tiers/commande';
import { OsShowComponent } from '@pages/dmc/marche/contrat/os/os-show/os-show.component';
import { OsAddComponent } from '@pages/dmc/marche/contrat/os/os-add/os-add.component';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { BordereauPrixAddComponent } from '@pages/fournisseur/bordereau-prix/bordereau-prix-add/bordereau-prix-add.component';

@Component({
  selector: 'app-fournisseur-show',
  templateUrl: './fournisseur-show.component.html',
  styleUrls: ['./fournisseur-show.component.scss']
})
export class FournisseurShowComponent implements OnInit {
  datas: any;
isLoading: boolean =false;
@Input() isChild: boolean = false;
breadCrumbItems!: Array<{}>;
  fournisseur!: Fournisseur;
  f: Fournisseur;
  filterCollapsed: boolean = false;
  fournisseurs: Fournisseur[];
  categories: Categorie[]
  filter: any;
  currentUser: any;
  i: any;
  form: FormGroup;
  type: string = "TABLEAU";
  // required = Globals.required;
  // global = {country: Globals.country, device: Globals.device};
  demandes: DemandePrix[];
  bordereau: BordereauPrix[];
  fichiers: any[] = []
  view: boolean = false
  date: string
  typeRow = []
  os: any[] = []
  commandes: Commande[] = []
  factures: Facture[] = []
  paiements: Paiement[] = []
  receptions: Reception[] = []
  certificats: Certificat[] = []
  projets: Projet[] = []
  contratsMarche: ContratMarche[] = []
  onReturnLibelle(type: string): string {
    if (!type) return '';
    switch (type) {
      case 'MARCHE':
        return 'Marché';
      case 'CONVENTION':
        return 'Convention';
      case 'BON_COMMANDE':
        return 'Bon de commande';
      case 'PRESTATION':
        return 'Prestation';
      case 'FOURNITURE':
        return 'Fourniture';
      case 'TRAVAUX':
        return 'Travaux';
      case 'SERVICE':
        return 'Service';
      default:
        return type;
    }
  }

  tauxR: any = 0;
  missingInfo: any[] = []
  expiredInfo: any[] = []

  files: any[] = [];
  inFiles: any[] = [];
  extension: any;
  file: any
  fileList: any[] = [];
  tiersFileList: any[] = [];
//   // userSession = Globals.user;

  @ViewChild("viewFile", { static: false }) previewFiles: ElementRef;
  @ViewChild("option", { static: false }) previewOptions: ElementRef;

  constructor(
    public router: Router,
    private location: Location,
    public route: ActivatedRoute,
    // public globals: ThemeOptions,
    private modalService: NgbModal,
    private ordreService: OsService,
    private projetService: ProjetService,
    private filterService: FilterService,
    private factureService: FactureService,
    private contratService: ContratService,
    private devisService: DevisTiersService,
    private commandeService: CommandeService,
    private receptionService: ReceptionService,
    private certificatService: CertificatService,
    private bordereauService: BordereauPrixService,
    private tokenService: TokenStorageService,
    private fournisseurService: FournisseurService,
    private demandeService: DemandeCotationService,
    private permissionsService: NgxPermissionsService,
    private contratMarcheService: ContratMarcheService,
    private paiementTiersService: PaiementTiersService
  ) {
     this.fournisseurService.uuid = this.route.snapshot.params['id']
     this.fournisseur = this.fournisseurService.getFournisseur();
     const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
     this.permissionsService.loadPermissions(permission);
     this.fournisseurService.show(this.route.snapshot.params['id']).subscribe((res: any) => {
       this.f = res;
       if(this.f.folder != null && this.f.folder.files.length > 0) this.fileList = this.f.folder.files
       if(this.f.informationFinancieres){
         this.f.informationFinancieres.forEach(elt => {
           if(elt.folder !== null && elt.folder.files !== null) elt.folder.files.forEach(el => this.tiersFileList.push(el));
         });
       }
       this.fournisseurService.setFournisseur(this.f);
       this.tauxR = this.tauxRemplissage(this.f);
       this.criticalInfos();
       const create = DateHelperService.getFormatFrenchDateTime(this.f.createdAt)
       const update = DateHelperService.getFormatFrenchDateTime(this.f.updatedAt)
       this.date = 'Créer le ' + create + ' Modifier le ' + update
       this.onGetDashboard(res.uuid);
    });
    /**/
     this.demandeService.index(this.route.snapshot.params['id']).subscribe((res: any) => {
      this.demandes = res;
    }) 
  }

  ngOnInit() {
    this.getBreadCrumbItems();
    this.getTiers();
    this.currentUser = this.tokenService.getDataToken();
  }

  /**
  * BreadCrumb
  */
  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: 'TIERS', active: true },
      { label: 'Details du tiers', active: true }
    ];
  }

  getTiers() {
    this.fournisseurService.show(this.route.snapshot.params['id']).subscribe((res: any) => {
      if (res) {
        this.fournisseur = res.fournisseur;
      }
    })
   }

  /**
    * Recuperer les information du tableau de bord
    * @param fournisseurUuid
   */
    onGetDashboard(fournisseurUuid) {
        const value = {type: 'TABLEAU', value: null}
        this.filterService.dashboard(value, 'tiers', fournisseurUuid).subscribe(
        res => {
            this.filter = this.filterService.filter;
            this.datas = res;
            return this.datas
        },
        error => {}
        );
    }

  criticalInfos() {
    let folder = this.f.folder;
    let files = [];
    let check = ['Registre de commerce', "Attestation d'assurance", "Audit interne"];
    let checkE = ["Statut de l'entreprise", "DFE", "Attestation de mise à jour CNPS"];
    const dateActuelle = new Date();
    const createdAt = new Date(this.f.createdAt);

    const dateOlddemarcheQualiteFile = new Date(this.f.dateOlddemarcheQualiteFile);
    const dateOldauditInterneFile = new Date(this.f.dateOldauditInterneFile);
    const dateOldfailiteFile = new Date(this.f.dateOldfailiteFile);
    const dateOldassuranceFile = new Date(this.f.dateOldassuranceFile);
    const dateOldcnps = new Date(this.f.dateOldcnps);

    if(folder !== null){
      files = folder.files;
      check.forEach(c => {
        let file = files.find(elt => elt.name === c);
        if(!file || file == undefined) this.missingInfo.push(c)
      });
      if(this.f.type == 'ENTREPRISE'){
        checkE.forEach(c => {
          let file = files.find(elt => elt.name === c);
          if(!file || file == undefined) this.missingInfo.push(c)
        });
      }
    }
    if(this.f.banques.length == 0) this.missingInfo.push("Informations bancaires")
    if(this.f.informationFinancieres.length == 0) this.missingInfo.push("Informations sur les 03 derniers chiffres d'affaires")
    if(this.f.taxes.length == 0) this.missingInfo.push("Taxes applicables au tiers")
    if(this.f.attesNonFailite == null || this.f.attesNonFailite == '') this.missingInfo.push("Attestation de non faillite")
    if(this.f.demarcheQualite == 'OUI' && dateOlddemarcheQualiteFile < dateActuelle) this.expiredInfo.push("Démarche qualité (Document Expiré)")
    if(this.f.attesNonFailite == 'OUI' && dateOldfailiteFile < dateActuelle) this.expiredInfo.push("Attestation de non faillite (Document Expiré)")
    if(this.f.dateOldassuranceFile !== null && dateOldassuranceFile < dateActuelle) this.expiredInfo.push("Attestation d'assurance (Document Expiré)")
    if(this.f.dateOldcnps !== null && dateOldcnps < dateActuelle) this.expiredInfo.push("Attestation de mise à jour CNPS (Document Expiré)")

    if(this.f.projets.length == 0) this.missingInfo.push("Projets réalisés")
  }


  onChangeLoad(bool: boolean, type: string): void {
    this.view = bool;
    this.type = type;
    this.fournisseurService.uuid = this.f.uuid;
    if(type === 'TABLEAU'){
      this.onGetDashboard(this.f.uuid);
    }else if(type === 'INFORMATIONS'){
      console.log(type)
    }else if(type === 'APPEL'){
      console.log(type)
    }else if(type === 'DEMANDE'){
      console.log(type)
      this.demandeService.tiersUuid = this.f.uuid;
      console.log('this.fournisseur.uuid', this.f.uuid)
    }else if(type === 'DEVIS'){
      console.log(type)
      //this.fournisseurService.uuid = this.f.uuid;
      console.log('this.fournisseur.uuid', this.f.uuid)
    }else if(type === 'COMMANDE'){
      console.log(type)
      this.commandeService.index(this.route.snapshot.params['id']).subscribe((res: any) => {
        this.commandes = res;
      })
    }else if(type === 'ORDRE'){
      this.ordreService.index(null, this.route.snapshot.params['id']).subscribe((res: any) => {
        this.os = res;
      })
    }else if(type === 'RECEPTION'){
      this.receptionService.index(this.route.snapshot.params['id'], null).subscribe((res: any) => {
        this.receptions = res;
      })
    }else if(type === 'CERTIFICAT'){
      this.certificatService.index(this.route.snapshot.params['id'], null).subscribe((res: any) => {
        this.certificats = res;
      })
    }else if(type === 'FACTURE'){
      this.factureService.index(this.route.snapshot.params['id'], null, null).subscribe((res: any) => {
        this.factures = res;
      })
    }else if(type === 'PAIEMENT'){
      this.paiementTiersService.index(this.route.snapshot.params['id'], null).subscribe((res: any) => {
        this.paiements = res;
      })
    }else if(type === 'PROJET'){
      console.log(type)
      this.projetService.index(null, null, null, this.route.snapshot.params['id']).subscribe(res =>{
        this.projets = res
      })
    }else if(type === 'CONTRAT'){
      this.contratMarcheService.index(null, null, null, this.route.snapshot.params['id']).subscribe(res =>{
        this.contratsMarche = res
      })
    }else if(type === 'FICHIER'){
      console.log(type)
    }else if(type === 'COURRIER'){
      console.log(type)
    }else if(type === 'BORDEREAU'){
      this.fournisseurService.uuid = this.f.uuid;
      this.bordereauService.index(null).subscribe((res: any) => {
        this.bordereau = res;
      }) 
      console.log(type)
    }else if(type === 'ANALYSE'){
      console.log(type)
    }else if(type === 'EVALUATION'){
      console.log(type)
    }
  }

  add(type: string){
    if(type === 'DEMANDE'){
      this.modalService.dismissAll();
      this.demandeService.edit = false;
      this.fournisseurService.setFournisseur(this.f);
      this.demandeService.setOrigin('SHOW');
      this.modal(DemandeAddComponent, 'modal-basic-title', 'xl', true, 'static', 'full-screen')
    }
    else if(type === 'DEVIS'){
      this.modalService.dismissAll();
      this.devisService.edit = false;
      this.modal(DevisAddComponent, "modal-basic-title", "xl", true, "static", "full-screen")
    }
    else if(type === 'COMMANDE'){
      this.modalService.dismissAll();
      this.commandeService.edit = false
      this.modal(CommandAddComponent, "modal-basic-title", "xl", true, "static", "full-screen")
    }else if(type === 'FACTURE'){
        this.modalService.dismissAll();
        this.factureService.edit = false
        this.fournisseurService.uuid = this.route.snapshot.params['id']
        this.modal(FactureAddComponent, "modal-basic-title", "lg", true, "static", "full-screen")
    }else if(type === 'ORDRE'){
        this.modalService.dismissAll();
        this.ordreService.edit = false;
        this.modal(OrdreAddComponent, "modal-basic-title", "xl", true, "static", "full-screen")
    }else if(type === 'RECEPTION'){
        this.modalService.dismissAll();
        this.receptionService.edit = false
        this.fournisseurService.uuid = this.route.snapshot.params['id']
        this.modal(ReceptionAddComponent, "modal-basic-title", "lg", true, "static", "full-screen")
    }else if(type === 'PAIEMENT'){
      this.fournisseurService.uuid = this.route.snapshot.params['id']
      this.modal(PaiementAddComponent, "modal-basic-title", "xl", true, "static", "full-screen")
    }else if(type === 'BORDEREAU'){
      this.fournisseurService.uuid = this.route.snapshot.params['id']
      this.modal(BordereauPrixAddComponent, "modal-basic-title", "xl", true, "static", "full-screen")
    }
    // else if(type === 'CONTRAT'){
    //   this.modalService.dismissAll();
    //   this.contratService.edit = false;
    //   this.modal(ContratAddComponent, "modal-basic-title", "xl", true, "static", "full-screen")
    // }else if(type === 'BORDEREAU'){
    //   this.modalService.dismissAll();
    //   this.bordereauService.edit = false;
    //   this.modal(BordereauPrixAddComponent, "modal-basic-title", "xl", true, "static", "full-screen")
    // }else if(type === 'ANALYSE'){
    //   console.log(type)
    // }else if(type === 'EVALUATION'){

    // }else if(type === 'PAIEMENT'){
    //   this.fournisseurService.uuid = this.route.snapshot.params['id']
    //   this.modal(PaiementAddComponent, "modal-basic-title", "xl", true, "static", "full-screen")
    // }
  }

  disable(row){
    Swal.fire({
    title: '',
    text: 'Voulez-vous vraiment désactiver le compte du fournisseur '+ row.nom +' ?',
    showCancelButton: true,
    showCloseButton: true,
    cancelButtonText: 'Annuler',
    confirmButtonText: '<i class="fas fa-bell-slash"></i> Désactiver',
    confirmButtonColor: 'btn btn-info',
  }).then((willDelete) => {
    if (willDelete.dismiss) {
    } else {
      this.fournisseurService.delete(row.uuid).subscribe((res: any) => {
        if (res) {}
      });
    }
  });
  }

  modal(component, type, size, center, backdrop, style?){
    this.modalService
      .open(component, {
        ariaLabelledBy: type,
        size: size,
        centered: center,
        backdrop: backdrop
      })
      .result.then(result => {
        })
  }

//   back(){
//     this.demandeService.tiersUuid = null;
//     this.fournisseurService.uuid = '';
//     this._location.back();
//   }

  tauxRemplissage(item) {
    let nullItems = 0;
    let notNullItem = 0;
    let totalItems = 0;

    let excludesKeys = ['create', 'createdAt', 'update', 'updatedAt', 'file', 'folder', 'id', 'length', 'uuid', 'title', 'code', 'isBlackListed', 'isValid'];
    if(item !== undefined){
      for (const key of Object.keys(item)) {
        if(!excludesKeys.includes(key)) totalItems++
        if((item[key] == null || item[key] == "" || item[key].length == 0) && !excludesKeys.includes(key)) nullItems++;
        if(item[key] !== null && item[key] !== "" && item[key].length !== 0 && !excludesKeys.includes(key)) notNullItem++;
      }
      return parseFloat((((notNullItem * 100) / totalItems).toFixed(2)));
    }

    return 0;
  }

  showOs(item) {
    this.ordreService.setOs(item)
    this.modale(OsShowComponent, 'modal-basic-title', 'xl', true, 'static')
  }

  editOs(item) {
    this.ordreService.edit = true
    this.ordreService.setOs(item)
    this.modale(OsAddComponent, 'modal-basic-title', 'xl', true, 'static')
  }

  deleteOs(item) {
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
        // this.ordreService.getDelete(item.uuid).subscribe((res: any) => {
        //   if (res.status === 'success') {
        //     const index = this.os.findIndex((x) => {
        //       return x.uuid === item.uuid;
        //     });
        //     if (index !== -1) {
        //       this.os.splice(index, 1);
        //     }
        //     Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
        //   }
        // });
      }
    });
  }

  printCertificat(row) {
    this.certificatService.getPrinterShow(this.currentUser.uuid, row.uuid);
  }

  modale(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      windowClass: style,
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => { }, (reason) => { });
  }

  showFile2(item){
    this.file = item
    this.modal(this.previewFiles, 'modal-basic-title', 'lg', true, 'static');
  }

  showFile(term, origin = 'fournisseur', data = null){
    this.file = null;
    switch (origin) {
      case 'fournisseur':
        let search = this.fileList.find(elt => elt.name === term);
        this.file = search;
        break;
      case 'informationFinancieres':
        let newTerm = (term == 'Etat financier')? term + ' ' + data: term + ' n° '+data;
        let search2 = this.tiersFileList.find(elt => elt.name === newTerm);
        console.log(newTerm, search2);
        this.file = search2;
        break;

      default:
        break;
    }

    if(this.file && this.file !== null){
        this.modale(this.previewFiles, 'modal-basic-title', 'lg', true, 'static')
      } else {
        Swal.fire('', 'Le fichier "'+ term + '" n\'a pas été uploadé', 'success');
    };
  }

    goBack() {
        this.location.back();
    }

    editContrat(item) {}

    showContrat(item) {}

    deleteContrat(item) {}

    // majContrat(item, i) {}

    // Met à jour le numéro du contrat marché à l'index i
    majContrat(item, i) {
        // Vérifie que l'item et l'index sont valides
        if (!item || i === undefined || i === null) {
            return;
        }
        // Par exemple, ouvrir une modale pour éditer le numéro du contrat
        // Ici, on suppose que vous avez une méthode ou un composant de modale pour cela
        // Vous pouvez adapter selon votre logique métier
        // const modalRef = this.modalService.open(/* Votre composant de modale ici */, {
        //     size: 'md',
        //     centered: true,
        //     backdrop: 'static'
        // });
        // modalRef.componentInstance.contrat = item;
        // modalRef.componentInstance.index = i;

        // modalRef.result.then((result) => {
        //     if (result && result.numero) {
        //         // Met à jour le numéro du contrat dans la liste
        //         if (this.contratsMarche && this.contratsMarche[i]) {
        //             this.contratsMarche[i].numero = result.numero;
        //         }
        //         // Vous pouvez aussi appeler un service pour persister la modification côté serveur
        //         // this.contratMarcheService.updateNumero(item.uuid, result.numero).subscribe(...)
        //     }
        // }, (reason) => {
        //     // Fermeture ou annulation de la modale
        // });
    }

}
