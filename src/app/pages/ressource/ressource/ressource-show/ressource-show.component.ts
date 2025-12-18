import Swal from 'sweetalert2';
import { FormGroup } from '@angular/forms';
import { Location } from '@angular/common';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ActivatedRoute, Router } from '@angular/router';
import { Ressource } from '@core/models/ressource/ressoure';
import { FilterService } from '@core/services/other/filter.service';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { StockService } from '@core/services/ressource/stock.service';
import { PrixAchatService } from '@core/services/ressource/prix-achat.service';
import { RessourceService } from '@core/services/ressource/ressource.service';
import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { RessourceAddComponent } from '../ressource-add/ressource-add.component';
import { PrixAchatAddComponent } from '@pages/ressource/prixAchat/prix-achat-add/prix-achat-add.component';
import { StockAddComponent } from '@pages/ressource/stock/stock-add/stock-add.component';
import { environment } from '@env/environment';


@Component({
  selector: 'app-ressource-show',
  templateUrl: './ressource-show.component.html',
  styleUrl: './ressource-show.component.scss'
})
export class RessourceShowComponent implements OnInit {

  ressource: Ressource;
  etatRow = [];
  categorieRow = [];
  publicUrl = environment.publicUrl;
  view: boolean = false;
  etatTitle: string = "etat";
  categorieTitle: string = "categorie";
  name: boolean = false
  libelle: Boolean = false;
  designation: Boolean = false;
  designationTitle: string = "Désignation"
  libelleTitle: string = "";
  nameTitle: string = "Libellé";
  userTitle: string = "Crée par";
  filter: any;
  label: boolean
  autre: boolean
  ressources: any[];

  widget: any;
  listing: any;
  date: any;
  title: string
  form: FormGroup;
  type: string = "TABLEAU";
  typeDepreciation: string
  methode: string
  depreciationAnnuelle : number = 0
  depreciationMensuelle : number = 0
  depreciationJournalier : number = 0
  depreciationAccumule : number = 0
  valeurComptable : number = 0
  prixAchats = []
  stocks = []
  composites = []
  historiques = []

  PrixUnitaire = []
  AncienPrix = []
  Tiers = []

  quantites : number = 0
  montants : number = 0
  prixPondere: number = 0
  meilleureMontant: number = 0
  prixPond: number = 0
  prix: number

  typeRow = [
    { label: 'ARTICLE DE BASE', value: 'BASE' },
    { label: 'ARTICLE COMPOSITE', value: 'COMPOSITE' }
  ];
  faker = [
    {id: 1},
    {id: 2},
    {id: 3},
    {id: 4},
    {id: 5}
  ]
  defaultRow1 = [
    {
      id: 1,
      motif: "Visite de chantier 1",
      date: "01/11/2021",
      intervenant: 12,
      travaux: 56,
      prochaine: "11/11/2021 10:30",
      dateCreation: "11/11/2021 10:30"
    },
    {
      id: 2,
      motif: "Visite de chantier 2",
      date: "01/11/2021",
      intervenant: 43,
      travaux: 56,
      prochaine: "11/11/2021 10:30",
      dateCreation: "11/11/2021 10:30"
    }
  ];

  files: any[] = [];
  inFiles: any[] = [];
  extension: any;
  file: any

  @ViewChild("viewFile", { static: false }) previewFiles: ElementRef;
  @ViewChild("option", { static: false }) previewOptions: ElementRef;

  constructor(
    public router: Router,
    private modalService: NgbModal,
    private route: ActivatedRoute,
    private ressourceService: RessourceService,
    private location: Location,
    private prixService: PrixAchatService,
    private stockService: StockService,
    private filterService: FilterService,
    private prixAchatService: PrixAchatService
  ) {
    this.ressourceService.uuid = this.route.snapshot.params['id']
    this.ressourceService.show(this.route.snapshot.params['id']).subscribe((res: any) => {
      if (res) {
        this.ressource = res.data;
        if(!this.ressource.origin || this.ressource.origin == '' || this.ressource.origin == null || this.ressource.origin == undefined) this.ressource.origin = 'SIG'
        this.composites = res.data.composants
        const create = DateHelperService.getFormatFrenchDateTime(this.ressource.createdAt) + ' par ' + this.ressource.create
        const update = DateHelperService.getFormatFrenchDateTime(this.ressource.updatedAt)  + ' par ' + this.ressource.update
        this.date = 'Créer le ' + create + ' Modifier le ' + update
        const code = this.ressource.code ? this.ressource.code : ''
        this.title = "Détail de l'article  "+ code
      }
    });
  }

  ngOnInit(): void {
  }
  editRessource(row) {
    this.ressourceService.setRessource(row);
    this.ressourceService.edit = true;
    this.modal(RessourceAddComponent, 'modal-basic-title', 'lg', true, 'static');
  }

  add(type?: string){
    if(type === 'PRIX'){
      this.modalService.dismissAll();
      this.prixAchatService.edit = false;
      this.modal(PrixAchatAddComponent, 'modal-basic-title', 'lg', true, 'static')
    }else if(type === 'STOCK'){
      this.modalService.dismissAll();
      this.stockService.edit = false;
      this.modal(StockAddComponent, 'modal-basic-title', 'lg', true, 'static')
    }
  }
  onChangeLoad(bool: boolean, type: string) {
    this.view = bool;
    this.type = type
    if(type === 'TABLEAU'){
     this.getTableau()
    }else if(type === 'PRIX'){
      this.type = 'PRIX'
      this.label = true;
      this.autre = false;
      this.name = false;
      this.libelle = false;
      this.designation = false;
      this.typeRow = [{ label: 'PRIX DE VENTE TIERS', value: 'PRIX' }]
      this.getPrix()
    }else if(type === 'STOCK'){
      this.type = 'STOCK';
      this.label = false;
      this.autre = true;
      this.name = false;
      this.libelle = false;
      this.designation = false;
      this.typeRow = [{ label: 'STOCK EN ENTREPOT', value: 'STOCK' }]
      this.getSTock()
    }else if(type === 'PRODUIT' ){
      this.type = 'PRODUIT';
      this.label = false;
      this.autre = false;
      this.name = false;
      this.libelle = false;
      this.designation = true;
      this.designationTitle = "Désignation"
      this.typeRow = [{ label: 'PRODUIT COMPOSITE', value: 'PRODUIT' }]
      this.getProduit()
    }else if(type === 'COMMANDE'){
      this.type = 'COMMANDE'
      this.name = false;
      this.libelle = false;
      this.designation = false;
      this.label = false;
      this.autre = false
      this.typeRow = [{ label: 'COMMANDE TIERS', value: 'COMMANDE' }]
      this.getCommand()
    }else if(type === 'HISTORIQUE'){
      this.type = 'HISTORIQUE'
      this.name = false;
      this.libelle = false;
      this.designation = false;
      this.label = false;
      this.autre = false
      this.typeRow = [{ label: 'HISTORIQUE', value: 'HISTORIQUE' }]
      this.getHistorique()
    }
  }

  delete(ressource) {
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
        this.ressourceService.delete(ressource.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            const index = this.ressources.findIndex((x) => {
              return x.uuid === this.ressource.uuid;
            });
            if (index !== -1) {
              this.ressources.splice(index, 1);
            }
            Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
          }
        });
      }
    });
  }
  getTableau(){
    this.ressourceService.getValueDashSingle(this.ressourceService.uuid).subscribe(res => {
      this.widget = res.widget
      this.listing = res.listing
    })
  }
  getPrix(){
    this.prixService.index(this.ressourceService.uuid, null).subscribe((res: any) => {
      this.prixAchats = res.data;
      
      let quantite = 0
      let montant = 0
      let data: any[] = []
      this.prixAchats.forEach((item: any) => {
        data.push(item.montantttc)
        montant += Number(item.montantht)
        quantite += Number(item.qteMin)
      })
      this.meilleureMontant = data.length > 0 ? data.reduce((a, b) => Math.min(a, b)) : 0;
      this.prixPondere = data.length > 0 ? montant / quantite : 0
    });
  }
  getSTock(){
    this.stockService.index(this.ressourceService.uuid).subscribe((res: any) => {
      console.log(this.ressourceService.uuid)
      this.stocks = res.data;
      let quantite = 0
      let montant = 0
      this.stocks.forEach((item: any) => {
        quantite += Number(item.quantite)
        montant += Number(item.valeur)
      })
      this.quantites = quantite
      this.montants = montant
    });
  }
  getProduit(){
    this.ressourceService.show(this.ressourceService.uuid).subscribe((res: any) => {
      if (res) {
        this.composites = res.data.composants
      }})
  }
  getCommand(){
  }
  getHistorique(){
    this.prixService.index(this.ressourceService.uuid, null).subscribe((res: any) => {
      this.historiques = res.data
    })
    this.prixService.getHistorique(this.ressourceService.uuid).subscribe((res:any) => {
      let prixUnitaire = []
      let ancienPrix = []
      let tiers = []
      res.data.forEach((item: any) => {
        prixUnitaire.push(Number(item.prixUnitaire))
        ancienPrix.push(Number(item.ancien))
        tiers.push(item.fournisseur.nom)
      })
      this.PrixUnitaire = prixUnitaire
      this.AncienPrix = ancienPrix
      this.Tiers = tiers
    })
  }
  getCalulPrix(row){
    this.prixAchats = row;
    let quantite = 0
    let montant = 0
    let data: any[] = []
    this.prixAchats.forEach(item => {
      data.push(item.montantttc)
      montant += Number(item.montantht)
      quantite += Number(item.qteMin)
    })
    this.meilleureMontant = data.length > 0 ? data.reduce((a, b) => Math.min(a, b)) : 0;
    this.prixPondere = data.length > 0 ? montant / quantite : 0
  }
  getCalulStock(row){
    this.stocks = row
    let quantite = 0
    let montant = 0
    this.stocks.forEach((item: any) => {
      quantite += Number(item.quantite)
      montant += Number(item.valeur)
    })
    this.quantites = quantite
    this.montants = montant
  }
  
  goBack() {
    this.location.back();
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
        if(result == 'new'){
          this.getTableau()
          this.getPrix()
          this.getSTock()
          this.getProduit()
          this.getCommand()
          this.getHistorique()
        }
      })
  }

  get f() {
    return this.form.controls;
  }

}
