import { Component } from '@angular/core';
import { GlobalComponent } from 'src/app/global-component';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Fournisseur } from '@core/models/tiers/fournisseur';
import { Stationnement } from '@core/models/parc-auto/stationnement';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { VehiculeService } from '@core/services/parc-auto/vehicule.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { StationnementService } from '@core/services/parc-auto/stationnement.service';
import { FormArray, FormBuilder, FormGroup, UntypedFormGroup, Validators } from '@angular/forms';
import { FournisseurService } from '@core/services/tiers/fournisseur.service';

@Component({
  selector: 'app-stationnement-add',
  templateUrl: './stationnement-add.component.html',
  styleUrls: ['./stationnement-add.component.scss']
})
export class StationnementAddComponent {
  fileContent: any;
  files: any[] = [];
  filesContent: any;
  inFiles: any[] = [];
  factureSelected: any;
  edit: boolean = false;
  vehiculeSelected: any;
  compagnieSelected: any;
  form!: UntypedFormGroup;
  submit: boolean = false;
  vehiculeForm: FormGroup;
  loading: boolean = false;
  vehiculeList: any[] = [];
  isLoading: boolean = false;
  stationnement!: Stationnement;
  compagnies: any = []
  validation = GlobalComponent.validation;
  title: string = "Ajouter une carte de stationnement";

  constructor(
    private activeModal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private vehiculeService: VehiculeService,
    private fournisseurService: FournisseurService,
    private uploadService: FolderUploadService,
    private stationnementService: StationnementService,
  ) {
    this.edit = this.stationnementService.edit;
    this.title = (!this.edit) ? 'Ajouter une carte de stationnement' : 'Modifier la carte de stationnement: ' + this.stationnement.code;
    this.stationnement = this.stationnementService.getStationnement();
    this.fournisseurService.index('MAIRIE').subscribe(res => { this.compagnies = res }, error => {});
    this.newForm();
  }

  ngOnInit(): void {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      date: [null, [Validators.required]],      
      facture: [null],      
      vehicules: this.formBuild.array([]),
      dateD: [null, [Validators.required]],
      dateF: [null, [Validators.required]],
      etat: [null, [Validators.required]],
      compagnie: [null, [Validators.required]],
      dateRen: [null],
      description: [null],
      deleted: this.formBuild.array([]),
    });

    this.vehiculeForm = this.formBuild.group({
      uuid: [null],
      id: [null],
      numero: [null],
      vehicule: [null],
      vehiculeSelect: [null]
    });
  }

  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      const files = this.uploadService.getDataFolderUpload()
      const data = this.uploadService.onSaveFormData(form, files);
      this.stationnementService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            // this.modal.dismiss();
            this.activeModal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'STATIONNEMENT_UPDATED', payload: res.data });
            } else {
              this.emitter.emit({ action: 'STATIONNEMENT_ADD', payload: res.data });
            }
          }
        },
        error => { });
    } else {
      return;
    }
  }

  setCompagnieUuid(uuid) {
    if (uuid) {
      this.f['compagnie'].setValue(uuid);
    } else {
      this.f['compagnie'].setValue(null);
    }
  }

  setFactureUuid(uuid) {
    if (uuid) {
      this.f['facture'].setValue(uuid);
    } else {
      this.f['facture'].setValue(null);
    }
  }

  setImmatriculationUuid(uuid) {    
    if (uuid) {
      this.v['vehicule'].setValue(uuid)
      this.onLoadVehicule(uuid);
    } else {
      this.f['vehicule'].setValue(null);    
      this.vehiculeSelected = null
    }
  }

  onLoadVehicule(uuid) {
    this.vehiculeService.show(uuid).subscribe((res: any) => {
      if (res) { 
        this.vehiculeSelected = res.data;
      }
    });
  }

  addVehicule() {
    // Correction du problème : vérifier que vehiculeSelected est bien défini et éviter l'ajout de doublons
    if (
      this.v['vehicule'].value &&
      this.v['numero'].value &&
      this.vehiculeSelected &&
      this.vehiculeSelected.uuid
    ) {
      // Vérifier si le véhicule est déjà dans la liste pour éviter les doublons
      const alreadyExists = this.vehicules.value.some(
        v => v.vehicule === this.vehiculeSelected.uuid
      );
      if (alreadyExists) {
        // Optionnel : afficher un message d'erreur ou notifier l'utilisateur
        return;
      }

      this.vehicules.push(
        this.formBuild.group({
          uuid: [null],
          id: [null],
          index: [this.vehicules.length + 1],
          numero: [this.vehiculeForm.value.numero],
          vehicule: [this.vehiculeSelected.uuid, [Validators.required]],
          description: [this.vehiculeSelected.immatriculation + " " + this.vehiculeSelected.detail],
          detail: [this.vehiculeSelected.detail],
          immatriculation: [this.vehiculeSelected.immatriculation || '']
        })
      );
      // Retirer le véhicule sélectionné de la liste des véhicules disponibles
      // this.vehiculeList = this.vehiculeList.filter(
      //   v => v.uuid !== this.vehiculeSelected.uuid
      // );
      for (var i = 0; i < this.vehiculeList.length; i++) {
        if (this.vehiculeList[i].uuid == this.vehiculeSelected.uuid) {
          this.vehiculeList.splice(i, 1);
        }
      }
      this.vehiculeList = [...this.vehiculeList]
      this.vehiculeForm.reset();
      this.vehiculeSelected = null;
    }

  }

  onVehiculeChange($event) {
    this.vehiculeSelected = $event
  }

  onDeleteVehicule(item, i) {
    this.vehiculeList = [...this.vehiculeList, item]
    this.vehicules.removeAt(i)
    this.deleted.push(
      this.formBuild.group({
        uuid: [item.uuid]
      }))
  }

  editForm() {
    if (this.edit) {
      const data = { ...this.stationnementService.getStationnement() };
      this.stationnement = data;
      data.date = DateHelperService.fromJsonDate(data.date);
      data.dateD = DateHelperService.fromJsonDate(data.dateD);
      data.dateF = DateHelperService.fromJsonDate(data.dateF);
      data.dateRen = DateHelperService.fromJsonDate(data.dateRen);
      this.compagnieSelected = data.compagnie;
      //@ts-ignore
      data.compagnie = data.compagnie == null?null: data.compagnie.uuid;      
      this.factureSelected = data.facture;
      data.facture = data.facture ? data.facture.uuid : null;
      this.form.patchValue(data);
      this.vehicules.clear()
      data.vehicules.forEach((element) => {
        this.vehicules.push(
          this.formBuild.group({
            uuid: [element.uuid],
            id: [element.id],
            index: [this.vehicules.length + 1],
            numero: [element.numero],
            vehicule: [element.vehicule.uuid, [Validators.required]],
            description: [element.vehicule.immatriculation + " " + element.vehicule.detail],
            detail: [element.vehicule.detail],
            immatriculation: [element.vehicule.immatriculation]
          })
        );
      });
      this.filesContent = this.uploadService.onLoadFiles(this.stationnement.folder)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
    }
  }

  // dateFields = [
  //   {
  //     label: 'Date d\'achat',
  //     id: 'date',
  //     name: 'date',
  //     placeholder: 'Date Achat',
  //     required: true,
  //     readOnly: this.edit,
  //     minDate: null
  //   },
  //   {
  //     label: 'Date de début',
  //     id: 'dateD',
  //     name: 'dateD',
  //     placeholder: 'Date début',
  //     required: true,
  //     readOnly: this.edit || !this.form?.get('date')?.value,
  //     minDate: this.form?.get('date')?.value
  //   },
  //   {
  //     label: 'Date de fin',
  //     id: 'dateF',
  //     name: 'dateF',
  //     placeholder: 'Date fin',
  //     required: true,
  //     readOnly: this.edit || !this.form?.get('dateD')?.value,
  //     minDate: this.form?.get('dateD')?.value
  //   },
  //   {
  //     label: 'Date de renouvellement',
  //     id: 'dateRen',
  //     name: 'dateRen',
  //     placeholder: 'Date renouvellement',
  //     required: false,
  //     readOnly: this.edit || !this.form?.get('dateF')?.value,
  //     minDate: this.form?.get('dateF')?.value
  //   }
  // ];

  close() {
    this.form.reset()
    this.activeModal.dismiss('Cancel');
  }
  get f() { return this.form.controls; }
  get v() { return this.vehiculeForm.controls; }
  get deleted() { return this.form.get('deleted') as FormArray; }
  get vehicules() { return this.form.get('vehicules') as FormArray; }
}
