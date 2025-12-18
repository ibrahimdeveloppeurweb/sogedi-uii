import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { Globals } from '@core/helpers/globals';
import { Constat } from '@core/models/projet/constat';
import { Dqe } from '@core/models/projet/dqe';
import { OptionConstat } from '@core/models/projet/option-constat';
import { Projet } from '@core/models/projet/projet';
import { SousProjet } from '@core/models/projet/sous-projet';
import { DevisQuantitatifService } from '@core/services/dmc/devis-quantitatif.service';
import { OptionDevisQuantitatifService } from '@core/services/dmc/option-devis-quantitatif.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { ConstatService } from '@core/services/projet/constat.service';
import { DqeService } from '@core/services/projet/dqe.service';
import { ProjetService } from '@core/services/projet/projet.service';
import { SousProjetService } from '@core/services/projet/sous-projet.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { BsLocaleService } from 'ngx-bootstrap/datepicker';

@Component({
  selector: 'app-constat-add',
  templateUrl: './constat-add.component.html',
  styleUrl: './constat-add.component.scss'
})
export class ConstatAddComponent {
  dqe: Dqe;
  projet: Projet;
  sousProjet: SousProjet;
  constat: Constat;
  optionConstat: OptionConstat;
  form: FormGroup;
  title: string = "";
  edit: boolean = false;
  submit: boolean = false;
  required = Globals.required;
  nbDuree = 0;
  pndSelected: any;
  filesContent: any;
  ligneSelected: any;
  agentSelected: any;
  groupeSelected: any;
  projetSelected: any;
  sectionSelected: any;
  autoriteSelected?: any;
  programmeSelected: any;
  tacheSelected: any = null; // Changé de "" à null
  selectConstatFile: any = "";
  done: any[] = [];
  files: any[] = [];
  dones: any[] = [];
  inFiles: any[] = [];
  sectionsDqe: any[] = [];
  maxQuantite = 0;
  initiale = 0;
  DqeConstat = {
    uuid: "",
    code: "",
    unite: "",
    designation: "",
    parent: "",
    des: ""
  };

  dqeList: any[] = [];
  selectedDqeUUid: any;
  itinerairesSousProjet: any[] = [];

  initialPeriod: any;
  displayedPeriod: any;
  periodChanged: boolean;

  constructor(
    public modal: NgbActiveModal,
    private dqeService: DqeService,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private projetService: ProjetService,
    private sousProjetService: SousProjetService,
    private localeService: BsLocaleService,
    private constatService: ConstatService,
    private activatedRoute: ActivatedRoute,
    private uploadService: FolderUploadService,
    private dqService: DevisQuantitatifService,
    private optionDqService: OptionDevisQuantitatifService
  ) {
    this.localeService.use("fr");
    this.edit = this.constatService.edit;
    this.newForm();
    this.sousProjet = this.sousProjetService.getSousProjet();
    if (this.sousProjet === undefined) {
      this.projet = this.projetService.getProjet();
    } else {
      this.projet = this.sousProjet.projet;
      this.itinerairesSousProjet.push(this.sousProjet.itineraire);
      this.f['sousProjet'].setValue(this.sousProjet.uuid);
    }

    this.optionConstat = this.constatService.getOptionConstat();
    this.f['lot'].setValue(this.projet.lot.uuid);
    this.title = !this.edit
      ? "Ajouter un constat"
      : "Modifier le constat :" + this.optionConstat.numero;
    this.dqService.index(this.projet.lot.uuid).subscribe(res => {
      this.dqeList = res;
    });

    if (this.edit && this.constatService.getConstat().dqe !== null) {
      this.setDqeUuid(this.constatService.getConstat().dqe.uuid);
    }
  }

  ngOnInit(): void {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      lot: [null],
      sousProjet: [null],
      constats: this.formBuild.array([
        this.formBuild.group({
          id: [null],
          uuid: [null],
          code: [null, [Validators.required]],
          itineraire: [null, [Validators.required]],
          periode: [null, [Validators.required]],
          designation: [null, [Validators.required]],
          unite: [null, [Validators.required]],
          quantite: [null, [Validators.required]],
          maxQuantite: [0],
          initiale: [0],
          file: [null],
          fileName: [null],
          dqe: [null],
          tache: [null, [Validators.required]],
          section: [null, [Validators.required]]
        })
      ])
    });
  }

  editForm() {
    if (this.edit) {
      const data = { ...this.constatService.getOptionConstat() };
      console.log("dqe List", this.dqeList);
      console.log("constat data", data);
      this.constats.controls = [];
      
      // Stocker l'objet tache complet
      this.tacheSelected = data.tache;
      console.log("tache selected", this.tacheSelected);
      
      this.onGetChildrenOptionDq(data.section.uuid);
      
      this.constats.push(
        this.formBuild.group({
          id: [data.id],
          uuid: [data.uuid],
          code: [data.code, [Validators.required]],
          itineraire: [data.itineraire.uuid, [Validators.required]],
          periode: [DateHelperService.fromJsonDate(data.periode), [Validators.required]],
          designation: [data.designation, [Validators.required]],
          unite: [data.unite, [Validators.required]],
          quantite: [data.quantite, [Validators.required]],
          // Stocker l'objet tache complet, pas seulement l'UUID
          tache: [data.tache, [Validators.required]], 
          file: [null],
          fileName: [data.file.src ? data.file.src : "Le fichier"],
          section: [data.section.uuid, [Validators.required]],
          dqe: [
            this.constatService.getConstat().dqe
              ? this.constatService.getConstat().dqe.uuid
              : null
          ]
        })
      );

      this.initialPeriod = data.periode;
      this.displayedPeriod = DateHelperService.fromJsonDate(data.periode);

      data.periode = DateHelperService.getFormatFrenchDateTime(data.periode);
      this.form.patchValue(data);
      this.sectionSelected = data.section;
    }
  }

  onSelectDate(value, elem) {
    console.log("onSelectDate", value);
  }

  onOpenCalendar(container) {
    container.monthSelectHandler = (event: any): void => {
      container._store.dispatch(container._actions.select(event.date));
    };
    container.setViewMode("year");
  }

  onReturnParentDirect(parent, item?) {
    const data = this.dqe.options.filter(item => item.id === parent);
    return data[0].libelle;
  }

  onAddConstat() {
    return this.constats.push(
      this.formBuild.group({
        id: [null],
        uuid: [null],
        code: [null, [Validators.required]],
        itineraire: [null, [Validators.required]],
        periode: [null, [Validators.required]],
        designation: [null, [Validators.required]],
        unite: [null, [Validators.required]],
        quantite: [null, [Validators.required]],
        maxQuantite: [0],
        initiale: [0],
        tache: [null, [Validators.required]],
        file: [null],
        fileName: [null],
        section: [null, [Validators.required]],
        dqe: [null]
      })
    );
  }

  onDeleteConstat(i) {
    this.constats.removeAt(i);
  }

  onSelectTache(event, row) {
    if (event) {
      let data = this.dqe.options.filter(item => item.uuid === event.uuid);
      row.controls.tache.setValue(data[0]);
      row.controls.code.setValue(data[0].code);
      row.controls.designation.setValue(data[0].designation);
      row.controls.unite.setValue(data[0].unite);
    }
  }

  handleUpload(event, row) {
    const file = event.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      this.selectConstatFile = reader.result;
      row.controls.file.setValue(this.selectConstatFile);
      row.controls.fileName.setValue(file.name);
    };
  }

  setSectionUuid(uuid, row) {
    if (uuid) {
      this.onGetChildrenOptionDq(uuid, row);
    } else {
      row.controls.section.setValue(null);
    }
  }

  onGetChildrenOptionDq(uuid, row?) {
    this.optionDqService.index(this.selectedDqeUUid, uuid).subscribe(
      res => {
        if (res) {
          if (row) {
            row.controls.section.setValue(uuid);
          }
          this.done = res;
          
          // Si on est en mode édition et qu'on a une tâche sélectionnée
          if (this.edit && this.tacheSelected && this.done.length > 0) {
            // Trouver la tâche correspondante dans la liste done
            const selectedTask = this.done.find(item => item.uuid === this.tacheSelected.uuid);
            if (selectedTask && this.constats.controls[0]) {
              // Mettre à jour avec l'objet complet
              this.constats.controls[0].get('tache').setValue(selectedTask);
            }
          }
        }
      },
      error => {
        console.error('Erreur lors du chargement des options:', error);
      }
    );
  }

  // Méthode modifiée pour gérer l'objet complet
  onLog(value: any, row) {
    if (!value) return;
    
    console.log('Tâche sélectionnée:', value);
    
    // Stocker l'objet complet dans le FormControl
    row.controls.tache.setValue(value);
    row.controls.code.setValue(value.code);
    row.controls.designation.setValue(value.libelle);
    row.controls.unite.setValue(value.unite);
    row.controls.initiale.setValue(value.quantite);
    row.controls.maxQuantite.setValue(value.quantite - value.quantiteExecute);
    
    console.log(
      "maxQuantite:", value.quantite - value.quantiteExecute,
      "quantite:", value.quantite,
      "quantiteExecute:", value.quantiteExecute
    );
    
    row.controls.quantite.setValidators(
      Validators.max(value.quantite - value.quantiteExecute)
    );
    row.controls.quantite.updateValueAndValidity();
  }

  // Fonction de comparaison pour ng-select
  compareWith(item1: any, item2: any): boolean {
    if (!item1 || !item2) return false;
    if (typeof item1 === 'string' || typeof item2 === 'string') {
      return item1 === item2;
    }
    return item1.uuid === item2.uuid;
  }

  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      let form = { ...this.form.value };
      
      // Convertir les objets tache en UUID avant l'envoi
      if (form.constats && form.constats.length > 0) {
        form.constats = form.constats.map(constat => {
          if (constat.tache && typeof constat.tache === 'object') {
            return {
              ...constat,
              tache: constat.tache.uuid
            };
          }
          return constat;
        });
      }
      
      if (this.edit && form.constats[0].periode == this.displayedPeriod) {
        form.constats[0].periode = this.initialPeriod;
      }
      
      const files = this.uploadService.getDataFolderUpload();
      const data = this.uploadService.onSaveFormData(form, files);
      
      this.constatService.add(data).subscribe(
        res => {
          if (res.status === "success") {
            if (this.form.value.uuid) {
              this.modal.close("UPDATE");
              this.modal.dismiss();
              this.emitter.emit({
                action: "CONSTAT_UPDATED",
                payload: res.data
              });
            } else {
              this.modal.close("new");
              this.modal.dismiss();
              this.emitter.emit({ action: "CONSTAT_ADD", payload: res.data });
            }
          }
          this.emitter.stopLoading();
        },
        error => {
          console.error('Erreur lors de la sauvegarde:', error);
        }
      );
    } else {
      console.log('Formulaire invalide');
      return;
    }
  }

  onClose() {
    this.form.reset();
    this.constatService.setConstat(null);
    this.constatService.edit = false;
    this.modal.close("ferme");
  }

  get f() {
    return this.form.controls;
  }

  get constats() {
    return this.form.get("constats") as FormArray;
  }

  setDqeUuid(uuid, item?) {
    if (uuid) {
      this.selectedDqeUUid = uuid;
      this.optionDqService.index(uuid, null, "PARENT").subscribe(
        res => {
          if (res) {
            this.sectionsDqe = res;
          }
        },
        error => {
          console.error('Erreur lors du chargement des sections:', error);
        }
      );
    }
  }

  onReturnLibelle(value) {
    if (value === "ENTREPRISE_TRAVAUX") {
      return "EXECUTION";
    } else if (value === "MISSION_CONTROLE") {
      return "MISSION";
    } else if (value === "BUREAU_ETUDE") {
      return 'BUREAU D\'ETUDE';
    } else {
      return "N/A";
    }
  }
}