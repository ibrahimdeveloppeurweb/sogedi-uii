import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { Sortie } from '@core/models/sortie';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ActivatedRoute, Router } from '@angular/router';
import { Stock } from '@core/models/moyens-generaux/stock';
import { Entrepot } from '@core/models/moyens-generaux/entrepot';
import { GlobalComponent } from './../../../../global-component';
import { EmitterService } from '@core/services/extra/emitter.service';
import { Inventaire } from '@core/models/moyens-generaux/inventaire';
import { EntrepotAddComponent } from '../entrepot-add/entrepot-add.component';
import { SortieService } from '@core/services/moyens-generaux/sortie.service';
import { EntrepotService } from '@core/services/moyens-generaux/entrepot.service';
import { InventaireService } from '@core/services/moyens-generaux/inventaire.service';
import { SortieAddComponent } from '@pages/besoin/sortie/sortie-add/sortie-add.component';
import { SortieShowComponent } from '@pages/besoin/sortie/sortie-show/sortie-show.component';
import { InventaireAddComponent } from '@pages/besoin/inventaire/inventaire-add/inventaire-add.component';
import { SortieValidateComponent } from '@pages/besoin/sortie/sortie-validate/sortie-validate.component';

@Component({
  selector: 'app-entrepot-show',
  templateUrl: './entrepot-show.component.html',
  styleUrl: './entrepot-show.component.scss'
})
export class EntrepotShowComponent {

  title = '';
  activeId = 1;
  columns: any[] = [];
  entrepot: Entrepot;
  stocks: Stock[] = [];
  sorties: Sortie[] = [];
  inventaires: Inventaire[] = [];
  type: string = 'VEHICULE'
  visible: boolean = false;
  etatTitle: string = ""
  categorieTitle: string = ""
  userTitle: string = "Crée par"
  nameTitle: string = "Immatriculation"
  etatRow = []
  widget: any;
  viewFilter = false;
  categorieRow = [];
  theming=GlobalComponent.theming
  showAttente: boolean = true;
  typeDefault:any;
  typeList: string = "liste";

  typeRow = [
    { label: 'VEHICULE', value: 'VEHICULE' },
  ];
  filter: any;
  total: 0;
  etatName: boolean = false;

  constructor(
    private router: Router,
    private location: Location,
    private route: ActivatedRoute,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private sortieService: SortieService,
    private entrepotService: EntrepotService,
    private inventaireService: InventaireService

  ) {
  }

  ngOnInit(): void {
    this.emitter.event.subscribe((data) => {
      if (data.action === 'SORTI_ADD') {
        this.appendToList(data.payload);
      }
      if (data.action === 'INVENTAIRE_ADD') {
        this.refreshAllData();
      }
      if (data.action === 'SORTIE_VALIDATED' || data.action === 'REFRESH_SORTIES') {
        this.getSortie(); 
        this.getData(); 
      }
    });
    this.refreshAllData();
  }
   appendToList(sortie): void {
    this.sorties.unshift(sortie);
  }
    
  getData() {
    this.entrepotService.show(this.route.snapshot.params['id']).subscribe((res: any) => {
      if (res) {
        this.entrepot = res;
        let mission = 0;
        let occupe = 0;
        let panne = 0;
        let reparation = 0;
        this.stocks = res.stocks;
        console.log(res.stocks);
        this.widget = {          
        stock: res?.list?.stock,
        appro: res?.list?.appro,
        sortie: res?.list?.sortie,
        occupe,
        panne,
        mission,
        reparation
      }
      }
    });
  }
  edit(row) {
    this.modalService.dismissAll();
    this.entrepotService.edit = true;
    this.entrepotService.setEntrepot(row)
    this.modal(EntrepotAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  getEtatBadgeColor(etat) {
    let color = '';
    if (etat === 'DISPONIBLE') {
      color = 'success'
    } else if (etat === 'REPARATION' || 'EN PANNE') {
      color = 'danger'
    } else if (etat === 'OCCUPE' || 'INDISPONIBLE' || 'EN MISSION') {
      color = 'warning'
    } else if (etat === 'REPARATION') {
      color = 'dark'
    }
    return color;
  }
  handleSelectionChange($event: any) {
  }
  onDelete($event: any) {
  }
  add(){
      this.sortieService.edit = false;
      this.sortieService.entrepots = this.route.snapshot.params['id'];
      this.modal(SortieAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }

  show(row) {
    this.router.navigate(['/admin/parc/flotte/entrepot/show/' + row.uuid]);

  }
  addInventaire() {
    this.sortieService.edit = false;
    
    const modalRef = this.modalService.open(InventaireAddComponent, {
      ariaLabelledBy: 'modal-basic-title',
      size: 'xl',
      centered: true,
      backdrop: 'static'
    });
    
    modalRef.result.then(
      (result) => {
        this.refreshAllData();
      }
    );
  }

  refreshAllData() {
    this.getData();        
    this.loadInventaires(); 
    this.getSortie();
  }

  Sortieshow(row) {
      this.sortieService.entrepots = this.route.snapshot.params['id'];
      this.modal(SortieShowComponent, 'modal-basic-title', 'xl', true, 'static');
  }

  onViewFilter(bool, type?) {
    this.viewFilter = bool;
    if (type == "SORTIE") {
      this.type = "SORTIE";
      this.onChangeLoad(this.type);
    } else if (type == "INVENTAIRE") {
      this.type = "INVENTAIRE";
      this.onChangeLoad(this.type);
    } else if (type == "ENTREPOT") {
      this.type = "ENTREPOT";
      this.onChangeLoad(this.type);
    } else if (type == "APPROVISIONNEMENT") {
      this.type = "APPROVISIONNEMENT";
    }
  }


  onSelectStock(list){
    this.stocks = [];

    if (list === "ATTENTE") {
      this.showAttente = true;
      this.sortieService.index().subscribe(
        (res: any) => {
          if (Array.isArray(res)) {
            console.log('res.data',res)
            res.forEach(element => {
              if(element.etat === "ATTENTE") {
                this.stocks.push(element); 
              }          
            });
          } else if (res) {
            console.log('res.data',res)
            [res].forEach(element => {
              if(element.traitement === 'ATTENTE') {
                this.stocks.push(element); 
              }          
            });
          }    

        },
        error => {}
      );

    } else {
      this.showAttente = false;
      this.sortieService.index().subscribe(
        (res: any) => {
          if (Array.isArray(res)) {
            res.forEach(element => {
              if(element.etat === "VALIDE") {
                this.stocks.push(element); 
              }          
            });
          } else if (res) {
            [res].forEach(element => {
              if(element.traitement === 'VALIDE') {
                this.stocks.push(element); 
              }          
            });            
          }    
        },
        error => {}
      );
    }
  }

  getSortie() {
    this.sorties = [];
    this.sortieService.index(null, null, null, null, this.route.snapshot.params['id']).subscribe({
      next: (res: any) => {
        if (res && res.data && Array.isArray(res.data)) {
          this.sorties = res.data;
        } else if (Array.isArray(res)) {
          this.sorties = res;
        } else {
          this.sorties = [];
        }
        
      },
      error: (error) => {
        console.error('Erreur lors du chargement des sorties:', error);
        this.sorties = [];
      }
    });
  }

  loadInventaires() {
    this.inventaires = [];
    this.inventaireService.index().subscribe({
      next: (res: any) => {
        if (res && res.data && Array.isArray(res.data)) {
          this.inventaires = res.data;
        } else if (Array.isArray(res)) {
          this.inventaires = res;
        } else {
          this.inventaires = [];
        }
      },
      error: (error) => {
        console.error('Erreur lors du chargement des sorties:', error);
        this.inventaires = [];
      }
    });
  }

  validate(row) {
    this.sortieService.setSortie(row);  
    this.sortieService.entrepots = this.route.snapshot.params['id'];
    const modalRef = this.modalService.open(SortieValidateComponent, {
      ariaLabelledBy: 'modal-basic-title',
      size: 'xl',
      centered: true,
      backdrop: 'static'
    });
    
    modalRef.result.then(
      (result) => {
        if (result === 'success') {
          this.getSortie(); 
          this.getData(); 
        }
      },
      
    );
  }

   onChangeLoad(type) {
    if (type === "SORTIE") {
       this.typeRow = [{ label: "INTERVENTION", value: "INTERVENTION" }];
       this.typeDefault = 'INTERVENTION'
       this.etatName = false
       this.getSortie();
       
    } else if (type === "ENTREPOT") {
      this.typeRow = [{ label: "ENTREPOT", value: "ENTREPOT" }];
      this.typeDefault = 'ENTREPOT'
      this.etatName = false
      this.getData();
    }
    else if (type === "INVENTAIRE") {
      this.typeRow = [{ label: "ENTREPOT", value: "ENTREPOT" }];
      this.typeDefault = 'ENTREPOT'
      this.etatName = false
      this.loadInventaires();
    }
  }

  goBack() {
    this.location.back();
  }
  modal(component, type, size, center, backdrop) {
    this.modalService
      .open(component, {
        ariaLabelledBy: type,
        size: size,
        centered: center,
        backdrop: backdrop
      })
      .result.then(
        result => {},
        reason => {}
      );
  }
}

