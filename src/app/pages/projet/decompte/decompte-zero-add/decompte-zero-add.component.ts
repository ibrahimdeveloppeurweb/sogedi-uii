import { environment } from "@env/environment";
import { Component, OnInit } from "@angular/core";
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  UntypedFormGroup,
  Validators
} from "@angular/forms";
import { NgbActiveModal } from "@ng-bootstrap/ng-bootstrap";
import { EmitterService } from "@core/services/extra/emitter.service";
import { DecompteService } from "@core/services/projet/decompte.service";
import { FolderUploadService } from "@core/services/other/folder-upload.service";
import { Projet } from "@core/models/projet/projet";
import { Subscription } from "rxjs";
import { ProjetService } from "@core/services/projet/projet.service";
import { DateHelperService } from "@core/helpers/date-helper.service";
import Swal from "sweetalert2";
import { DecompteZero } from "@core/models/projet/decompte-zero";
import { DevisQuantitatifService } from "@core/services/dmc/devis-quantitatif.service";
import { SousProjet } from "@core/models/projet/sous-projet";
import { SousProjetService } from "@core/services/projet/sous-projet.service";
import { Dq } from "@core/models/dmc/dq";
import { GlobalComponent } from "src/app/global-component";

@Component({
  selector: "app-decompte-zero-add",
  templateUrl: "./decompte-zero-add.component.html",
  styleUrls: ["./decompte-zero-add.component.scss"]
})
export class DecompteZeroAddComponent implements OnInit {

  private _STATE: DecompteZero = defaultState;
  // form: FormGroup = this.formBuild.group({
  //   id: [null],
  //   uuid: [null],
  //   libelle: [null, [Validators.required]],
  //   devisQuantitatif: [null, [Validators.required]],
  //   pourcentage: [0, [Validators.required, Validators.min(0)]],
  //   date: [null, [Validators.required]],
  //   sousProjet: [null]
  // });
  validation = GlobalComponent.validation;
  form!: UntypedFormGroup;
  loading: boolean = false;
  projet!: Projet;
  sousProjet?: SousProjet;
  sousProjetUuid: any;
  devisQuantitatifs: any[] = [];
  // devisQ : Dq [] = [];
  devisQuantitatif: any;
  file: any[] = [];
  inFile: any[] = [];
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;
  fileContent: any;

  publicUrl = environment.publicUrl;
  title: string = "Ajout du decompte zero";
  edit: boolean = false;
  submit: boolean = false;
  nonDefini = "NON DÉFINI";
  invalidDate!: string;
  noFiles!: string;
  montant: number;

  private _subs: Subscription[] = [];

  constructor(
    public activeModal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private projetService: ProjetService,
    private sousProjetService: SousProjetService,
    private decompteService: DecompteService,
    private uploadService: FolderUploadService,
    private devisQuantitifService: DevisQuantitatifService
  ) {
    this.sousProjet = this.sousProjetService.getSousProjet();
    if (this.sousProjet !== undefined) {
      this.devisQuantitatifs = this.sousProjet.devis;
      this.projet = this.sousProjet.projet;
      this.sousProjetUuid = this.sousProjet.uuid;
    } else {
      this.projet = this.projetService.getProjet();
      this.devisQuantitatifs = this.projet.devis;
      this.sousProjetUuid = null;
    }
    this.newForm();
  }

  ngOnInit(): void {
    const decompteZero = this.decompteService.getDecompteZero();
    if (decompteZero) {
      this.form.patchValue({
        ...decompteZero,
        devisQuantitatif: decompteZero.devisQuantitatif?.uuid ?? null
      });
      this.devisQuantitatif = decompteZero.devisQuantitatif?.uuid ?? null;
      this.onSelectDevis(this.devisQuantitatif);
    }
    this._setState();
  }

  newForm() {
    this.form = this.formBuild.group({
      id: [null],
      uuid: [null],
      libelle: [null, [Validators.required]],
      devisQuantitatif: [null, [Validators.required]],
      pourcentage: [0, [Validators.required, Validators.min(0)]],
      date: [null, [Validators.required]],
      sousProjet: [null]
    });
  }

  ngOnDestroy(): void {
    for (const sub of this._subs) {
      sub.unsubscribe();
    }
  }

  public getControl(name: string) {
    return this.form.controls[name];
  }

  private _setState() {
    const sub = this.form.valueChanges.subscribe(value => {
      this._STATE = Object.assign(this._STATE, value);
    });

    this._subs.push(sub);
  }

  private _setForm() {
    this._STATE.date = this._STATE.date
      ? DateHelperService.getFormatFrenchDateTime(this._STATE.date)
      : null;
    this.form.patchValue(this._STATE);
  }

  private _control(name: string): AbstractControl {
    return this.form.controls[name];
  }

  onOpenCalendar(container) {
    container.monthSelectHandler = (event: any): void => {
      container._store.dispatch(container._actions.select(event.date));
    };
  }

  onSubmit() {
    if (this.form.valid) {
      Swal.fire({
        title: "Enregistrement du décompte zero",
        text: this._STATE.uuid
          ? "Voulez-vous enregistrer les modifications apportées à ce décompte"
          : "Voullez-vous enregistrer ce décompte ?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Enregister",
        cancelButtonText: "Non"
      }).then((result: any) => {
        if (result.value) {
          let sousProjetUuid: any = "";
          // this.form.get("date").setValue(DateHelperService.getFormatFrenchDateTime(this._STATE.date));
          this.form.get("sousProjet").setValue(this.sousProjetUuid);

          const form = { ...this.form.value };
          const files = this.uploadService.getDataFolderUpload();
          const file = this.uploadService.getDataFileUpload();
          const data = this.uploadService.onSaveFormData(
            {
              ...form,
              projet: this.projet.uuid,
              sousProjet: this.sousProjetUuid
            },
            files,
            file
          );

          this._createDecompte(data);
        }
      });
    }
  }

  onSaveImage() {
    const imgSaved = this.uploadService.getDataFolderUpload();
    if (!imgSaved || imgSaved.length === 0) {
      this.noFiles = "Veuillez joindre au moins une pièce justificatives svp!";
      return;
    }
    this.noFiles = null;
    this.form.markAsDirty();
  }

  onClose() {
    this.form.reset();
    this.decompteService.setOldDecompte(null);
    this.uploadService.setDataForFolderUpload(null);
    this.activeModal.close("ferme");
  }

  private _createDecompte(data: FormData) {
    const sub = this.decompteService.genererDecompteZero(data).subscribe(
      res => {
        if (res.status === "success") {
          this.uploadService.setDataForFolderUpload(null);
          this.form.reset();
          this.decompteService.setDecompteZero(null);
          this.activeModal.close("new");
          this.emitter.emit({
            action: "DECOMPTE_ZERO_ADD",
            payload: res.data
          });
        }
        this.emitter.stopLoading();
      },
      error => {}
    );

    this._subs.push(sub);
  }

  onPourcentageChange(value) {
    if (this.devisQuantitatif != undefined) {
      let selectedDevis = this.devisQuantitatifs
        .filter(item => item.uuid === this.devisQuantitatif)
        .find(item => true);
      this.montant = (value * selectedDevis.montantT) / 100;
    }
  }

  // onPourcentageChange(event: Event) {
  //   const input = event.target as HTMLInputElement;
  //   const value = Number(input.value);
  //   if (this.devisQuantitatif != undefined) {
  //     let selectedDevis = this.devisQuantitatifs
  //       .filter(item => item.uuid === this.devisQuantitatif)
  //       .find(item => true);
  //     if (selectedDevis && !isNaN(value)) {
  //       this.montant = (value * selectedDevis.montantT) / 100;
  //     } else {
  //       this.montant = 0;
  //     }
  //   }
  // }

  onSelectDevis($event) {
    if (this.devisQuantitatif != undefined) {
      this.devisQuantitifService.show(this.devisQuantitatif)
        .subscribe(devis => {
          var oldDecompte = devis.decompteZero;
          if (oldDecompte && oldDecompte.uuid) {
            this._STATE = oldDecompte;
            if (this._STATE.folder && this._STATE.folder["files"]) {
              this.uploadService.setDataForFolderUpload(
                this._STATE.folder["files"]
              );
              this.filesContent = this.uploadService.onLoadFiles(
                this._STATE.folder
              );
              this.files = this.filesContent.files;
              this.inFiles = this.filesContent.inFiles;
            } else {
              this.files = [];
              this.inFiles = [];
            }
            this.title =
              "Modification du decompte zero: " + this._STATE.libelle;
            this._setForm();
            this.montant =
              (this.form.get("pourcentage").value * selectedDevis.montantT) /
              100;
          }
        });
      let selectedDevis = this.devisQuantitatifs
        .filter(item => item.uuid === this.devisQuantitatif)
        .find(item => true);
      this.montant =
        (this.form.get("pourcentage").value * selectedDevis.montantT) / 100;
      this.form.get("devisQuantitatif").setValue(this.devisQuantitatif);
    }
  }



  private _updateDecompte(data: FormData) {
    const sub = this.decompteService.update(data).subscribe(
      res => {
        if (res.status === "success") {
          this.uploadService.setDataForFolderUpload(null);
          this.form.reset();
          this.decompteService.setDecompteZero(null);
          this.activeModal.close("update");
          this.emitter.emit({
            action: "DECOMPTE_ZERO_UPDATED",
            payload: res.data
          });
        }
        this.emitter.stopLoading();
      },
      error => {}
    );

    this._subs.push(sub);
  }

  close() {
    this.form.reset()
    this.activeModal.dismiss('Cancel');
  }

  get f() { return this.form.controls; }
}

const defaultState = {
  libelle: null,
  devisQuantitatif: null,
  pourcentage: null,
  date: null
};
