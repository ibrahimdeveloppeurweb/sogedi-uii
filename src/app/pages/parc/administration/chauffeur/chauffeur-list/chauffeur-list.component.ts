import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Chauffeur } from '@core/models/parc-auto/chauffeur';
import { ChauffeurService } from '@core/services/parc-auto/chauffeur.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ChauffeurAddComponent } from '../chauffeur-add/chauffeur-add.component';
import Swal from 'sweetalert2';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FormBuilder, FormGroup } from '@angular/forms';
import { FilterService } from '@core/services/other/filter.service';
import { environment } from '@env/environment';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { Globals } from '@core/helpers/globals';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-chauffeur-list',
  templateUrl: './chauffeur-list.component.html',
  styleUrl: './chauffeur-list.component.scss'
})
export class ChauffeurListComponent implements OnInit {

  publicUrl = environment.publicUrl;
  agent: any;
  type : any;
  counts: any;
  filter: any;
  currentUser=Globals.user;

  isdeleteView: boolean = true;
  isTableView: boolean = false;

  filterForm: FormGroup;
  breadCrumbItems!: Array<{}>;
  isLoading: boolean = false;
  chauffeurs:Chauffeur[] = [];
  filterCollapsed: boolean = false;
  typesRow = [
    { label: "CHAUFFEUR", value: "CHAUFFEUR" },
  ];
theming = GlobalComponent.theming;

  constructor(
    private router:Router,
    private modalService:NgbModal,
    private emitter: EmitterService,
    private formBuilder: FormBuilder,
    private tokenService: TokenStorageService,    
  
    private filterService: FilterService,
    private chauffeurService:ChauffeurService
  ){
    this.currentUser = this.tokenService.getDataToken();

  }

  ngOnInit(){
    this.getBreadCrumbItems();
    this.initFilterForm()
    this.getChauffeur()
  }

  getChauffeur(){
    this.chauffeurs=[];
    this.chauffeurService.index().subscribe(res =>{
      if(res) {
        this.chauffeurs = res;
        this.isLoading = false;
      } 
    }, error => { });
    
  }
  /**
   * BreadCrumbItems
   * @param type 
   */
  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: 'PARC-AUTO', active: true },
      { label: 'Administrations', active: true },
      { label: 'Chauffeurs', active: true }
    ];
  }
  onAdd() {
    this.openModal(ChauffeurAddComponent, 'lg', true, 'static', false, false, '',  {edit: false,});
   }
  showChauffeur(row: Chauffeur) {
    this.router.navigate(['/admin/parc/administration/chauffeurs/show/' + row.uuid]);

  }
  edit(row: Chauffeur) {
    this.openModal(ChauffeurAddComponent, 'lg', true, 'static', false, false, '', {   edit: true, chauffeur: row  })
  }

  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ["CHAUFFEUR"],
      name: [null],
      dateD: [null],
      dateF: [null],
      user: [null],
      count: [10],
    })
  }
    appendToListChauffeur(row): void {
       this.chauffeurs.unshift(row);
    }
    
    updateChauffeur(row): void {
      const index = this.chauffeurs.findIndex(x => x.uuid === row.uuid);
      if (index !== -1) {
        this.chauffeurs[index] = row;
      }
    }

    onExport() {
      this.chauffeurService.export(this.currentUser.uuid, this.onFilter());

    }
    onPrinter() {
      this.chauffeurService.printer('LISTE', this.currentUser.uuid, this.filterForm.getRawValue());
    }

    onGenerateImportModel() {
      this.chauffeurService.getGenerer();
    }

    onImport() {
      this.chauffeurService.import(this.currentUser.uuid)
    }

    onFilter() {
      const $event = this.filterForm.getRawValue();
     this.type = this.f['type'].value;
      this.filterService.type = this.type;
      this.filter = null;
      this.chauffeurs= [];
      this.filterService.search($event, 'parc/vehicule', null).subscribe(
        res => {
          this.filter = this.filterService.filter;
            this.chauffeurs = res.data;
        },
        err => {}
      );
    }
   
  delete(chauffeur: Chauffeur) {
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
        this.chauffeurService.delete(chauffeur.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            const index = this.chauffeurs.findIndex((x) => {
              return x.uuid === chauffeur.uuid;
            });
            if (index !== -1) {
              this.chauffeurs.splice(index, 1);
            }
            Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
          }
        });
      }
    });
  }
  printer(row: Chauffeur) {
    this.chauffeurService.printer('SHOW', this.currentUser.uuid, row.uuid);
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
      console.log('dderre',result)
      if(result === 'ferme') {
        this.getChauffeur();
      }
    }, (reason) => {});
  }
  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    this.filterForm.get('type')?.setValue('USER');
  }
     get f() { return this.filterForm.controls; }
}
