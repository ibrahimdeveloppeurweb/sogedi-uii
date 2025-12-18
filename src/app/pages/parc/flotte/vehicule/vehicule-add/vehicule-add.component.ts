import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { Chauffeur } from '@core/models/parc-auto/chauffeur';
import { Marque } from '@core/models/parc-auto/marque';
import { Modele } from '@core/models/parc-auto/modele';
import { Serie } from '@core/models/parc-auto/serie';
import { Vehicule } from '@core/models/parc-auto/vehicule';
import { Agent } from '@core/models/rh/agent';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { ChauffeurService } from '@core/services/parc-auto/chauffeur.service';
import { ModeleService } from '@core/services/parc-auto/modele.service';
import { SerieService } from '@core/services/parc-auto/serie.service';
import { VehiculeService } from '@core/services/parc-auto/vehicule.service';
import { AgentService } from '@core/services/rh/agent.service';
import { ParcService } from '@core/services/parc-auto/parc.service'; 
import { MarqueService } from '@core/services/parc-auto/marque.service'; 
import { CarburantService } from '@core/services/parc-auto/carburant.service'; 
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { BsLocaleService } from 'ngx-bootstrap/datepicker';
import { GlobalComponent } from 'src/app/global-component';
import { CategorieService } from '@core/services/parc-auto/categorie.service';

@Component({
  selector: 'app-vehicule-add',
  templateUrl: './vehicule-add.component.html',
  styleUrl: './vehicule-add.component.scss'
})
export class VehiculeAddComponent implements OnInit {
  step: any;
  form: FormGroup;

  @Input() modalRefData: any;
  @Input() edit: boolean = false;
  
  loading: boolean = false;
  submitted: boolean = false;
  
  title: string = 'Ajouter un véhicule';
  vehicule: Vehicule;
  agent: Agent;
  chauffeur: Chauffeur;
  
  // Arrays pour ng-select
  marques: Array<Marque> = [];
  modeles: Array<Modele> = [];
  series: Array<Serie> = [];
  categories: any[] = [];
  parcs: any[] = [];
  carburants: any[] = [];
  agents: Array<Agent> = [];
  chauffeurs: Array<Chauffeur> = [];

  type: boolean = false;
  uuid = null;
  
  submit: boolean = false;
  file: any[] = [];
  inFile: any[] = [];
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;
  fileContent: any;
  toast = GlobalComponent.Toast;
  validation = GlobalComponent.validation;
  
  types = [
    { label: 'DIRECTION', value: 'DIRECTION' },
    { label: 'LOCATION', value: 'LOCATION' },
    { label: 'SERVICE', value: 'SERVICE' },
    { label: 'FONCTION', value: 'FONCTION' },
    { label: 'LIAISON', value: 'LIAISON' }
  ];
  
  disponibiliteRow = [
    { label: 'DISPONIBLE', value: 'DISPONIBLE' },
    { label: 'INDISPONIBLE', value: 'INDISPONIBLE' },
    { label: 'EPAVE', value: 'EPAVE' },
  ];

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private categorieService: CategorieService,
    private modeleService: ModeleService,
    private vehiculeService: VehiculeService,
    private serieService: SerieService,
    private agentService: AgentService,
    private chauffeurService: ChauffeurService,
    private uploadService: FolderUploadService,
    private localeService: BsLocaleService,
    // Ajoutez ces services
    private parcService: ParcService,
    private marqueService: MarqueService,
    private carburantService: CarburantService
  ) {
    this.localeService.use('fr');
    this.edit = this.vehiculeService.edit;
    this.type = this.vehiculeService.type;
    this.uuid = this.vehiculeService.uuid;
    this.newForm();
  }

  ngOnInit(): void {
    this.step = 1;
    
    this.f['modele'].valueChanges.subscribe((uuid: string) => {
      this.series = [];
      if (uuid) {
        this.loadSerie(uuid);
      }
    });

    this.f['marque'].valueChanges.subscribe((uuid: string) => {
      this.modeles = [];
      this.series = [];
      if (uuid) {
        this.loadModele(uuid);
      }
    });

    this.loadInitialData();
  }

  ngAfterViewInit(): void {
    if (this.edit) {
      this.vehiculeService.show(this.uuid).subscribe(res => {
        if (res) {
          this.vehicule = res;
          this.editForm();
        }
      }, error => { });
    }
  }

  loadInitialData() {
    this.loadCategorie();
    this.loadParcs();
    this.loadMarques();
    this.loadCarburants();
    this.loadAgents();
    this.loadChauffeurs();
  }

  loadParcs() {
    this.parcService.index().subscribe({
      next: (res: any) => {
        this.parcs = res;
      },
      error: (error) => {
        console.log('error loading parcs', error);
      }
    });
  }

  loadMarques() {
    this.marqueService.index().subscribe({
      next: (res: any) => {
        this.marques = res;
      },
      error: (error) => {
        console.log('error loading marques', error);
      }
    });
  }

  loadCarburants() {
    this.carburantService.index().subscribe({
      next: (res: any) => {
        this.carburants = res;
      },
      error: (error) => {
        console.log('error loading carburants', error);
      }
    });

  }

  loadAgents() {
    this.agentService.index().subscribe({
      next: (res: any) => {
        this.agents = res;
      },
      error: (error) => {
        console.log('error loading agents', error);
      }
    });
  }

  loadChauffeurs() {
    this.chauffeurService.index().subscribe({
      next: (res: any) => {
        this.chauffeurs = res
      },
      error: (error) => {
        console.log('error loading chauffeurs', error);
      }
    });
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      type: [null, [Validators.required]],
      parc: [null, [Validators.required]],
      marque: [null, [Validators.required]],
      modele: [null, [Validators.required]],
      serie: [null],
      categorie: [null, [Validators.required]],
      immatriculation: [null, [Validators.required]],
      carte: [null, [Validators.required]],
      chassis: [null, [Validators.required]],
      kilometrage: [null],
      dateMiseC: [null, [Validators.required]],
      carburant: [null, [Validators.required]],
      place: [null, [Validators.required]],
      cout: [null],
      date: [null],
      conso: [null, [Validators.required]],
      etat: [null],
      agent: [null],
      chauffeur: [null],
      nomChauffeur: [null],
      couleur: [null, [Validators.required]],
      annee: [null],
    });
  }

  goToPreviousStep() {
    if (this.step > 1) {
      this.step--;
    }
  }

  goToNextStep() {
    if (this.step === 2) {
    } else {
      this.step++;
    }
  }

  editForm() {
    if (this.edit) {
      const data = { ...this.vehicule.data };
      this.title = (!this.edit) ? 'Ajouter un véhicule' : 'Modifier le véhicule ' + data.immatriculation;

      data.date = DateHelperService.fromJsonDate(data.date);
      data.annee = DateHelperService.fromJsonDate(data.annee);
      data.dateMiseC = DateHelperService.fromJsonDate(data.dateMiseC);
      data.serie = data.serie;
      this.form.patchValue({
        ...data,
        chauffeur: data.chauffeur?.uuid || null,
        agent: data.agent?.uuid || null,
        modele: data.serie?.modele?.uuid || null,
        marque: data.serie?.modele?.marque?.uuid || null,
        carburant: data.carburant?.uuid || null,
        categorie: data.categorie?.uuid || null,
        parc: data.parc?.uuid || null,
      });
      this.filesContent = this.uploadService.onLoadFiles(this.vehicule.folder)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
      this.fileContent = this.uploadService.onLoadFile(this.vehicule.file)
      this.file = this.fileContent.file;
      this.inFile = this.fileContent.inFile;
      
      switch (data.etat) {
        case 'DISPONIBLE':
          data.etat = 'DISPONIBLE';
          break;
        case 'OCCUPE':
          data.etat = 'OCCUPE';
          break;
        case 'REFORMES':
          data.etat = 'REFORMES';
          break;
        case 'EN PANNE':
          data.etat = 'PANNE';
          break;
        case 'MISSION':
          data.etat = 'MISSION';
          break;
        case 'REPARATION':
          data.etat = 'REPARATION';
          break;
        default:
          data.etat = 'INDISPONIBLE';
          break;
      }

      if (data.serie?.modele?.marque?.uuid) {
        this.modeleService.index(data.serie.modele.marque.uuid).subscribe((res) => {
          this.modeles = res;
          this.f['modele'].setValue(data.serie.modele.uuid);
        });
      }

      if (data.serie?.modele?.uuid) {
        this.serieService.index(data.serie.modele.uuid).subscribe((res) => {
          this.series = res;
          this.f['serie'].setValue(data.serie.uuid);
        });
      }
      

      
    }
  }

  selectType(row) {
    if (row) {
      this.f['type'].setValue(row);
    } else {
      this.f['type'].setValue(null);
    }
  }

  onOpenCalendar(container) {
    container.monthSelectHandler = (event: any): void => {
      container._store.dispatch(container._actions.select(event.date));
    };
    container.setViewMode('year');
  }
  
  loadCategorie() {
  this.categorieService.index().subscribe({
    next: (res: any) => {
      this.categories = res;
    },
    error: (error) => {
      console.error(' Message:', error.message);
    },
    
  });
  
  }

  loadModele(uuid) {
    this.modeleService.index(uuid).subscribe(res => {
      return this.modeles = res;
    }, error => { });
  }

  loadSerie(uuid) {
    this.serieService.index(uuid).subscribe(res => {
      console.log(res);
      return this.series = res;
    }, error => { });
  }

  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      const files = this.uploadService.getDataFolderUpload();
      const file = this.uploadService.getDataFileUpload();
      const data = this.uploadService.onSaveFormData(form, files, file);
      this.vehiculeService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }

  onClose() {
    this.form.reset();
    this.modal.close('ferme');
  }

  get f() {
    return this.form.controls;
  }
}