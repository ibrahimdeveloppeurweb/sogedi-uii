import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { EmitterService } from '@core/services/extra/emitter.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { FilterService } from '@core/services/other/filter.service';
import { RessourceService } from '@core/services/ressource/ressource.service';
import { SousFamilleService } from '@core/services/ressource/sous-famille.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { GlobalComponent } from 'src/app/global-component';
import { RessourceAddComponent } from '../ressource-add/ressource-add.component';
import Swal from 'sweetalert2';
import { Ressource } from '@core/models/ressource/ressoure';

@Component({
  selector: 'app-ressource-list',
  templateUrl: './ressource-list.component.html',
  styleUrl: './ressource-list.component.scss'
})
export class RessourceListComponent implements OnInit  {

  filter: any;
  rotate = false;
  type: string = "TOUT";
  currentUser: any;
  filterForm: FormGroup;
  
  isLoading: boolean = false;
  breadCrumbItems!: Array<{}>;
  counts = GlobalComponent.counts;
  filterCollapsed: boolean = false;

  ressources: any[] = [];
  sousFamilles: any[] = [];

  ressourcesAttente: any[] = [];
  ressourcesValide: any[] = [];
  physique : number = 0
  alerte : number = 0
  attente : number = 0
  totalRessources: number = 0;

  filterData: any;


  typeRow = [
    { label: 'TOUTES LES ARTICLES', value: 'TOUT' },
    { label: 'ARTICLES EN ATTENTE DE VALIDATION', value: 'ATTENTE' },
    { label: 'ARTICLES DE BASE', value: 'BASE' },
    { label: 'ARTICLES COMPOSITE', value: 'COMPOSITE' },
  ];
  categorieRow = [
    { label: 'PRODUIT', value: 'PRODUIT' },
    { label: 'SERVICE', value: 'SERVICE' },
  ];
  showAttente: boolean;
theming=GlobalComponent.theming;

  constructor(
    public router: Router,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private formBuilder: FormBuilder,
    private filterService: FilterService,
    private tokenService: TokenStorageService,
    private ressourceService: RessourceService,
    private sousFamilleService: SousFamilleService,
    private permissionsService: NgxPermissionsService,
    ) {
      this.initFilterForm();
      this.currentUser = this.tokenService.getDataToken();
      this.ressourceList();
      this.getFilterData();
    }
  
  ngOnInit(): void {
    this.getBreadCrumbItems();
    const permission = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permission);
    this.emitter.event.subscribe((data) => {
      if (data.action === 'RESSOURCE_ADD') {
        this.appendToList(data.payload);
      }
      if (data.action === 'RESSOURCE_UPDATED') {
        this.update(data.payload);
      }
    });
  }
  appendToList(row): void {
    this.ressources.unshift(row);
    this.hydrateRessource(this.ressources);
  }
  update(row): void {
    const index = this.ressourcesAttente.findIndex(x => x.uuid === row.uuid);
  }
  add() {
    this.modalService.dismissAll();
    this.ressourceService.edit = false;
    this.modal(RessourceAddComponent, 'modal-basic-title', 'xl', true, 'static', 'full-screen')
  }
  show(row) {
    this.ressourceService.setRessource(row);
    this.router.navigate(['/admin/ressources/ressources/show/' + row.uuid]);
  }
  edit(row) {
    this.ressourceService.edit = true;
    this.ressourceService.setRessource(row);
    this.modal(RessourceAddComponent, 'modal-basic-title', 'xl', true, 'static', 'full-screen')
  }
  delete(row) {
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment supprimer cet enrégistrement ?',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="fas fa-trash-alt"></i> Supprimer',
      confirmButtonColor: '#d33',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        this.ressourceService.delete(row.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            const index = this.ressources.findIndex((x) => {
              return x.uuid === row.uuid;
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
  onPrinterList(ressource:Ressource) { 
    this.ressourceService.printer('LISTE', this.currentUser.uuid, ressource?.uuid);

  }
  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: 'Moyens géneraux', active: true },
      { label: 'Article', active: true }
    ];
  }
  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ['TOUTES LES ARTICLES'],
      dateD: [null],
      dateF: [null],
      designation: [null],
      categorie: [null],
      sousfamille: [null],
      libelle: [null],
      code: [null],
      ordre: [null],
      count: [25],
      user: [null]
    })
  }
  showAttenteRessources() {
    if (this.ressourcesAttente && this.ressourcesAttente.length > 0) {
        this.ressources = [...this.ressourcesAttente]; 
    } else {
        console.warn('Aucun article en attente trouvée');
        this.ressources = [];
    }
}

  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    this.filterForm.get('type')?.setValue('RESSOURCE');
  }
  ressourceList() {
    this.ressourceService.index(null, null, null, null).subscribe(res => {
        this.ressources = res;
        this.totalRessources = res.length; 
        this.hydrateRessource(this.ressources);
        this.onCalcul(this.ressources)
    }, error => { });
}

  hydrateRessource(data) {
      this.ressourcesAttente = [];
      this.ressourcesValide = [];
      data.forEach(elt => {
        if(elt.statut == 'ATTENTE') this.ressourcesAttente.push(elt)
        if(elt.statut !== 'ATTENTE') this.ressourcesValide.push(elt)
      });

      this.ressourcesAttente.forEach(elt => {
        if(!elt.origin || elt.origin == '' || elt.origin == null || elt.origin == undefined) elt.origin = 'SIG'
      });
      this.ressourcesValide.forEach(elt => {
        if(!elt.origin || elt.origin == '' || elt.origin == null || elt.origin == undefined) elt.origin = 'SIG'
      });
  }

  onFilter() {
    this.type = this.f["type"].value;
    this.filterService.type = this.type;
    this.filter = null
    this.ressources = []
    this.filterService.search(this.filterForm.getRawValue(), 'ressource/ressource', null).subscribe(
      res => {
        this.filter = this.filterService.filter
        this.ressources = res.data;
        
        this.hydrateRessource(this.ressources);
        this.onCalcul(this.ressources)
    }, err => { })
  }

  onChangeLoad($event) {
    this.type = $event
    if(this.type == 'TOUT' || this.type == 'BASE' || this.type == 'COMPOSITE'){
      this.ressourceService.index(null, $event, null, null).subscribe(res => {
        this.ressources = res;
        this.hydrateRessource(this.ressources);
        this.onCalcul(this.ressources)
      })
    }
    else if(this.type == 'ATTENTE'){
      this.ressourceService.index(null, 'TOUT', 'ATTENTE', null).subscribe(res => {
        this.ressources = res;
        this.hydrateRessource(this.ressources);
        this.onCalcul(this.ressources)
      })
    }
  }

  onCalcul(data){
    let physique = 0
    let alerte = 0
    let attente = 0
    data.forEach((item: any) => {
      physique += Number(item.stockPhysique)
      alerte += Number(item.stockAlert)
      if(item.statut == 'ATTENTE') attente++;
    })
    this.physique = physique
    this.alerte = alerte
    this.attente = attente
  }
   modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
      if(result == 'new') {
        this.ressourceService.index(null, null).subscribe(res => {
          this.ressources = res;
          this.onCalcul(this.ressources
        )}, error => {});
      }
    }, (reason) => {});
  }
  checkRequired(ressource){
    return (
      (ressource.immobilisation != null && ressource.immobilisation != 0) &&
      ressource.tva != 0 && (ressource.type != null && ressource.type != 0) &&
      (ressource.prix != null && ressource.prix != 0) &&
      (ressource.etat != null && ressource.etat != 0) &&
      (ressource.unite != null && ressource.unite != 0) &&
      (ressource.sousClasse != null && ressource.element != null) &&
      (ressource.evaluation != null && ressource.evaluation != 0)
    )
  }
  validate(ressource: Ressource) {
      Swal.fire({
        title: 'Validation',
        icon:'question',
        text: 'Voulez-vous vraiment valider cette ressource ?',
        showCancelButton: true,
        showCloseButton: true,
        cancelButtonText: 'Annuler',
        confirmButtonText: '<i class="ri-check-double-line"></i> Valider',
        confirmButtonColor: '#1bc943',
      }).then((willDelete) => {
        if (willDelete.dismiss) {
        } else {
          this.ressourceService.validate(ressource.uuid).subscribe((res: any) => {
            if (res.status === 'success') {
              this.ressourceList();
              Swal.fire('opération reussie', 'La validation a été éffectuée avec succès !', 'success');
            }
          });
        }
      });
    }
  getFilterData() {
    this.sousFamilleService.index(null).subscribe(res => {
      this.filterData = res;
      for (const key in this.filterData) {
        this.sousFamilles.push({
          key: this.filterData[key].uuid,
          value: this.filterData[key].libelle
        });
      }
    }, error => { });
  }
  get f() {
    return this.filterForm.controls;
  }

}





