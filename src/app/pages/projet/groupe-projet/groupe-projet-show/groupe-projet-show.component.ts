import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { truncated } from '@core/helpers/functions';
import { Convention } from '@core/models/dmc/convention';
import { Financement, Option } from '@core/models/dmc/financement';
import { Marche } from '@core/models/dmc/marche';
import { GroupeProjet } from '@core/models/projet/groupe-projet';
import { Projet } from '@core/models/projet/projet';
import { MarcheService } from '@core/services/dmc/marche.service';
import { FilterService } from '@core/services/other/filter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { GroupeProjetService } from '@core/services/projet/groupe-projet.service';
import { ProjetService } from '@core/services/projet/projet.service';
import { environment } from '@env/environment';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DocumentAddComponent } from '@pages/projet/document/document-add/document-add.component';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-groupe-projet-show',
  templateUrl: './groupe-projet-show.component.html',
  styleUrl: './groupe-projet-show.component.scss'
})
export class GroupeProjetShowComponent implements OnInit {
  image: any;
  agentUuid: string;
  groupe: GroupeProjet;
  truncated = truncated;
  convention: Convention;
  financement: Financement;
  projets: Projet[] = [];
  marches: Marche[] = [];
  groupeProjetUuid: string;
  filterForm!: UntypedFormGroup;
  isLoading: boolean = false;
  breadCrumbItems!: Array<{}>;
  currentTabs: string = 'INFOS';
  counts = GlobalComponent.counts;
  theming = GlobalComponent.theming;
  filterCollapsed: boolean = true;
  publicUrl = environment.publicUrl;
  dons: number = 0;
  emprunts: number = 0;
  montantTva: number = 0;
  dtzs: any[] = [];
  unites: any[] = [];
  regions: any[] = [];
  bailleurs: any[] = [];
  programmes: any[] = [];
  departements: any[] = [];

  constructor(
    private router: Router,
    private location: Location,
    private route: ActivatedRoute,
    private modalService: NgbModal,
    private filterService: FilterService,
    private marcheService: MarcheService,
    private projetService: ProjetService,
    private formBuilder: UntypedFormBuilder,
    private uploadService: FolderUploadService,
    private groupeProjetService: GroupeProjetService,
  ) {
    this.groupeProjetUuid = this.route.snapshot.params['id'];
    this.getFilterDataHelper();
    this.initFilterForm();
  }
  
  ngOnInit(): void {
    this.getGroupeProjet();
  }

  goBack() {
    this.location.back();
  }

  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: [null],
      code: [null],
      text: [null],
      numero: [null],
      region: [null],
      departement: [null],
      dtz: [null],
      unite: [null],
      programme: [null],
      bailleur: [null],
      dateD: [null],
      dateF: [null],
      count: [null]
    })
  }

  onFilter() {
    this.projets = [];
    this.marches = [];
    this.isLoading = true;
    this.filterService.search(this.filterForm.getRawValue(), 'projet/projet', this.groupe.uuid + '_' + null).subscribe((res:any) => {
      if (this.currentTabs === 'MARCHE') { this.marches = res.data } 
      else if (this.currentTabs === 'PROJET') { this.projets = res.data }
    }, (error) => {this.isLoading = false;}, 
    () => {this.isLoading = false;})
  }

  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    this.filterForm.get('type')?.setValue(this.currentTabs);
  }

  /**
  * BreadCrumb
  */
  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: 'Projets', active: true },
      { label: 'Groupe de projet', active: true }
    ];
  }

  onSelectTabs(tabs: string) {
    this.currentTabs = tabs;
    if(this.currentTabs === 'PROJET') {
      this.getProjets()
    } else if(this.currentTabs === 'MARCHE') {
      this.getMarches()
    }
    this.filterForm.get('type').setValue(this.currentTabs);
  }

  getGroupeProjet() {
    this.isLoading = true;
    this.groupeProjetService.show(this.groupeProjetUuid).subscribe((res:any) => {
      if(res) {
        this.groupe = res;
        this.convention = this.groupe?.convention;
        this.financement = this.groupe?.financement;
        
        if(this.financement && this.financement?.options) {
          this.sumFinancementOption(this.financement?.options);
        }
        this.isLoading = false;
      }
    }, (error) => {this.isLoading = false;}, 
    () => {this.isLoading = false;})
  }

  getProjets() {
    this.isLoading = true;
    this.projetService.index(this.groupeProjetUuid, null).subscribe((res: any) => {
      this.projets = res;
      this.isLoading = false;
    }, (error) => {this.isLoading = false;}, 
    () => {this.isLoading = false;})
  }

  getMarches() {
    this.isLoading = true;
    this.marcheService.index(this.groupeProjetUuid, null).subscribe((res: any) => {
      this.marches = res;
      this.isLoading = false;
    }, (error) => {this.isLoading = false;}, 
    () => {this.isLoading = false;})
  }

  getFilterDataHelper() {
    this.projetService.getFilterData().subscribe(data => {
      for (const key in data.regions) {
        this.regions.push({
          key: data.regions[key].id,
          value: data.regions[key].libelle
        });
      }
      for (const key in data.departements) {
        this.departements.push({
          key: data.departements[key].id,
          value: data.departements[key].libelle
        });
      }
      for (const key in data.dtz) {
        this.dtzs.push({
          key: data.dtz[key].id,
          value: data.dtz[key].libelle
        });
      }
      for (const key in data.unites) {
        this.unites.push({
          key: data.unites[key].id,
          value: data.unites[key].libelle
        });
      }
      for (const key in data.programmes) {
        this.programmes.push({
          key: data.programmes[key].id,
          value: data.programmes[key].libelle
        });
      }
      for (const key in data.bailleurs) {
        this.bailleurs.push({
          key: data.bailleurs[key].id,
          value: data.bailleurs[key].nom
        });
      }
    });
  }

  sumFinancementOption(options: Option[]) {
    this.dons = 0;
    this.emprunts = 0;
    this.montantTva = 0;
    options.forEach(item => {
      this.dons += item?.dons;
      this.emprunts += item?.emprunts;
      this.montantTva += item?.montantTva;
    })
  }

  onEdit(groupe: GroupeProjet) {
    this.router.navigateByUrl(`/admin/projets/groupe/edit/${groupe.uuid}`)
  }

  onDelete(groupe: GroupeProjet) {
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
        const deletion = this.groupeProjetService.delete(groupe.uuid).subscribe((res:any) => {
          if (res.status === 'success') {
            this.goBack()
          }
        })
      } else if (result.dismiss === Swal.DismissReason.cancel) {}
    });

  }

  onShow(type:string, data:any) {
    if(type === 'MARCHE') {}
  }

  onAdd() {
    const modalRef = this.modalService.open(DocumentAddComponent, {animation:true, size: 'lg', backdrop:'static', centered: true});
    modalRef.componentInstance.modalRefData = {data: this.groupeProjetUuid};
    modalRef.result.then((result: any) => {
      if(result === 'Success') {this.getGroupeProjet()}
    }, (reason) => {});
  }

  getChartDynamiqColor(value) {
    let color = '#7a7b97'
    // return '#179faa'
    if(value >= 0 && value <= 24) {
      color = '#f83245'
    } else if(value >= 25 && value <= 49) {
      color = '#f4772e'
    } else if(value >= 50 && value <= 64) {
      color = '#179faa'
    } else if(value >= 65 && value <= 99) {
      color = '#4191ff'
    } else if(value === 100) {
      color = '#2dcb73'
    }

    return color;
  }

  getMarchePhaseColor(phase: string) {
    let badge = 'dark'
    if(phase === 'TERMINE') {
      badge = 'success'
    } else if(phase === 'EN COURS') {
      badge = 'info'
    } else if(phase === 'ATTENTE') {
      badge = 'warning'
    } else if(phase === 'SUSPENDU') {
      badge = 'danger'
    } else if(phase === 'ANNULE') {
      badge = 'danger'
    }
    return badge;
  }

}
