import { Component } from '@angular/core';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { Patente } from '@core/models/parc-auto/patente';
import { GlobalComponent } from 'src/app/global-component';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { PatenteService } from '@core/services/parc-auto/patente.service';
import { VehiculeService } from '@core/services/parc-auto/vehicule.service';
import { FournisseurService } from '@core/services/tiers/fournisseur.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { FormArray, FormBuilder, FormGroup, UntypedFormGroup, Validators } from '@angular/forms';
@Component({
  selector: 'app-patente-add',
  templateUrl: './patente-add.component.html',
  styleUrls: ['./patente-add.component.scss']
})
export class PatenteAddComponent {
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
  patente!: Patente;
  compagnies: any = []
  validation = GlobalComponent.validation;
  title: string = "Ajouter une patente";

  constructor(
    private activeModal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private vehiculeService: VehiculeService,
    private fournisseurService: FournisseurService,
    private uploadService: FolderUploadService,
    private patenteService: PatenteService,
  ) {
    this.edit = this.patenteService.edit;
    this.fournisseurService.index('IMPOT').subscribe(res => { this.compagnies = res }, error => {});
    this.patente = this.patenteService.getPatente();
    this.title = (!this.edit) ? 'Ajouter une patente' : 'Modifier une patente ' + this.patente.code;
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
      compagnie: [null, [Validators.required]],
      facture: [null],
      vehicules: this.formBuild.array([]),
      dateD: [null, [Validators.required]],
      dateF: [null, [Validators.required]],
      etat: [null, [Validators.required]],
      dateRen: [null],
      description: [null],
      deleted: this.formBuild.array([]),
    });

    this.vehiculeForm = this.formBuild.group({
      uuid: [null],
      id: [null],
      numero: [null],
      parc: [null],
      vehicule: [null],
      vehiculeSelect: [null]
    });
  }

  onSubmit() {
    if(this.vehicules.length == 0) {
      Swal.fire(
        'Attention !',
        'Veuillez ajouter des véhicules au tableau avant d\'enrregistrer',
        'warning'
      );
      return
     }
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      const files = this.uploadService.getDataFolderUpload()
      const data = this.uploadService.onSaveFormData(form, files);
      this.patenteService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            // this.modal.dismiss();
            this.activeModal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'PATENTE_UPDATED', payload: res.data });
            } else {
              this.emitter.emit({ action: 'PATENTE_ADD', payload: res.data });
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }

  editForm() {
    if (this.edit) {
      const data = { ...this.patenteService.getPatente() };
      this.patente = data;
      data.date = DateHelperService.fromJsonDate(data.date);
      data.dateD = DateHelperService.fromJsonDate(data.dateD);
      data.dateF = DateHelperService.fromJsonDate(data.dateF);
      data.dateRen = DateHelperService.fromJsonDate(data.dateRen);      
      this.factureSelected = data.facture ? data.facture : null;
      this.compagnieSelected = data.tiers;
      //@ts-ignore
      data.compagnie = data.tiers.uuid;
      data.facture = data.facture ? data.facture.uuid : null;
      this.form.patchValue(data);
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
      this.filesContent = this.uploadService.onLoadFiles(this.patente.folder)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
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
  

  setImmatriculationUuid(uuid) {    
    if (uuid) {
      this.v['vehicule'].setValue(uuid)
      this.onLoadVehicule(uuid);
    } else {
      this.f['vehicule'].setValue(null);    
      this.vehiculeSelected = null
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

  close() {
    this.form.reset()
    this.activeModal.dismiss('Cancel');
  }

  get f() { return this.form.controls; }
  get v() { return this.vehiculeForm.controls; }
  get deleted() { return this.form.get('deleted') as FormArray; }
  get vehicules() { return this.form.get('vehicules') as FormArray; }
}
