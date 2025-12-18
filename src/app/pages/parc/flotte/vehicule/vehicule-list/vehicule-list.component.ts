import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { Marque } from '@core/models/parc-auto/marque';
import { Modele } from '@core/models/parc-auto/modele';
import { Parc } from '@core/models/parc-auto/parc';
import { RapportVehicule } from '@core/models/parc-auto/rapport-vehicule';
import { Serie } from '@core/models/parc-auto/serie';
import { Vehicule } from '@core/models/parc-auto/vehicule';
import { Categorie } from '@core/models/rh/categorie';
import { EmitterService } from '@core/services/extra/emitter.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { FilterService } from '@core/services/other/filter.service';
import { MarqueService } from '@core/services/parc-auto/marque.service';
import { ModeleService } from '@core/services/parc-auto/modele.service';
import { ParcService } from '@core/services/parc-auto/parc.service';
import { SerieService } from '@core/services/parc-auto/serie.service';
import { VehiculeService } from '@core/services/parc-auto/vehicule.service';
import { environment } from '@env/environment';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { GlobalComponent } from 'src/app/global-component';
import { VehiculeAddComponent } from '../vehicule-add/vehicule-add.component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-vehicule-list',
  templateUrl: './vehicule-list.component.html',
  styleUrl: './vehicule-list.component.scss'
})
export class VehiculeListComponent implements OnInit{

  filter: any;
  @Input() vehicules: Vehicule[];
  @Input() typeVehicule: string = "PARC";
  // @Input() widgets: any;
  widget: any;
  publicUrl = environment.publicUrl;
  series: Serie[] = [];
  modeles: Modele[] = [];
  parcs: Parc[] = [];
  marques: Marque[] = [];
  rapports: RapportVehicule[] = [];
  categorieRow: Categorie[] = [];
  type: string = 'VEHICULE'
  visible: boolean = false;
  etatTitle: string = ""
  categorieTitle: string = ""
  typeList: string = 'liste'
  userTitle: string = "Crée par"
  nameTitle: string = "Immatriculation"
  etatRow = [];
  currentUser: any;
  filterForm: FormGroup;
  theming= GlobalComponent.theming;

    isLoading: boolean = false;
    breadCrumbItems!: Array<{}>;
    counts = GlobalComponent.counts;
    filterCollapsed: boolean = false;
    etatsRow = [
    { label: "Disponible", value: "DISPONIBLE" },
    { label: "Occuper", value: "OCCUPE" },
    { label: "En réparation", value: "REPARATION" },
    { label: "En panne", value: "PANNE" },
    { label: "En mission", value: "MISSION" },
    { label: "Réformer", value: "REFORMER" },
  ];


  constructor(
    public router: Router,
    private modalService: NgbModal,
    private formBuilder: FormBuilder,    
    private filterService: FilterService,
    private tokenService: TokenStorageService,    
    private vehiculeService: VehiculeService,
    private permissionsService: NgxPermissionsService,
    ) {
    this.initFilterForm();
    this.currentUser = this.tokenService.getDataToken();
    }

  ngOnInit() {
    this.getBreadCrumbItems();
    const permission = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permission);
    this.loadData()
    this.getVehicule()
  }
  loadData() {
    this.vehiculeService.dashboard().subscribe(
      res => {
        this.widget = res.vehicule
    }, err => { })
  }
  getVehicule(){
    this.vehicules=[];
    this.series = [];
    this.modeles = [];
    this.parcs = [];
    this.marques = [];
    this.vehiculeService.index().subscribe((res)=> {
        if(res) {
          this.vehicules = res;
          console.log(res)
          this.isLoading = false;
        } 
      }, error => { });  
  }
  onSelectList(list){
    this.typeList = list;
  }
  appendToList(row): void {
    this.vehicules.unshift(row);
  }
  update(row): void {
    const index = this.vehicules.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.vehicules[index] = row;
    }
  }
  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: 'Flottes', active: true },
      { label: 'Véhicule', active: true }
    ];
  }
  
  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ['VEHICULE'],
      label: [null],
      name: [null],
      autre: [null],
      etat: [null],
      dateD: [null],
      dateF: [null],
      designation: [null],
      libelle: [null],
      code: [null],
      ordre: [null],
      count: [25],
      user: [null]
    })
  }
  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    this.filterForm.get('type')?.setValue('VEHICULE');
  }
  
  addVehicule() {
    this.modalService.dismissAll();
    this.vehiculeService.edit = false;
    this.openModal(VehiculeAddComponent, 'xl', true, 'static');
  }

  edit(row) {
    this.vehiculeService.uuid = row.uuid;
    this.vehiculeService.edit = true;
    this.openModal(VehiculeAddComponent, 'xl', true, 'static');
  }
  show(row: Vehicule) {
    this.router.navigate(['/admin/parc/flotte/vehicule/show/' + row.uuid]);
      
  }
  

  onExportList() {
    this.vehiculeService.export(this.currentUser.uuid, this.filterForm.getRawValue());

  }
  onPrinterList() {
       this.vehiculeService.printer('LISTE', this.currentUser.uuid, this.filterForm.getRawValue());

  }
  delete(item?) {
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment supprimer cet enrégistrement ?',
      icon: 'warning',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: 'Supprimer <i class="fas fa-trash-alt"></i>',
      confirmButtonColor: '#d33',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        this.vehiculeService.delete(item.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            this.getVehicule(); // Recharger les données                      
            Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
          }
        });
      }
    });
  }
  onFilter() {
    this.filterService.type = this.type;
    this.filter = null
    this.vehicules = [];
    this.series = [];
    this.modeles = [];
    this.parcs = [];
    this.marques = [];
    this.filterService.search(this.filterForm.getRawValue(), 'parc/vehicule', null).subscribe(
      res => {
        this.vehicules = res.data;
        this.isLoading = false;
      }, err => { }
    )
  }
  
  getEtatBadgeColor(etat) {
      let color='';
      if(etat === 'DISPONIBLE'){
        color= 'success'
      }else if(etat === 'REPARATION' || 'EN PANNE'){
        color= 'danger'
      }else if(etat === 'OCCUPE' || 'INDISPONIBLE'|| 'EN MISSION'){
        color= 'warning'
      }else if(etat === 'REPARATION'){
        color='dark'
      }
      return color;
    }
    
    onImageError(event: any): void {
        if (event.target) {
          event.target.src = 'assets/images/avatars/vehicule.png';
          event.target.classList.add('image-error');
      }
    }

    openModal(
    component: any,
    size: "sm" | "md" | "lg" | "xl" = "md",
    centered: boolean = true,
    backdrop: boolean | "static" = "static"
  ) {
    const modalRef = this.modalService.open(component, {
      ariaLabelledBy: "modal-basic-title",
      size: size,
      centered: centered,
      backdrop: backdrop,
    });

    modalRef.result.then(
      (result: any) => {        
        if (result === 'new' || result === 'updated') {
            this.loadData()
          this.getVehicule(); //       
        }
      },
      (reason) => {
        console.log('Modal fermé sans résultat:', reason);
      }
    );
  }

}