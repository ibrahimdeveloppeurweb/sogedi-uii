import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { Projet } from '@core/models/projet/projet';
import { PvExecution } from '@core/models/projet/pv-execution';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { PvExecutionService } from '@core/services/projet/pv-execution.service';
import { AngularEditorConfig } from '@kolkov/angular-editor';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-definitive-add',
  templateUrl: './definitive-add.component.html',
  styleUrl: './definitive-add.component.scss'
})
export class DefinitiveAddComponent implements OnInit {
  modalRefData = {
    pv: null,
    edit: false,
    projet: null,
  }
  projet: Projet;
  pv: PvExecution;
  form!: FormGroup;
  edit: boolean = false;
  loading: boolean = false;
  submitted: boolean = false;
  theming = GlobalComponent.theming;
  validation = GlobalComponent.validation;
  title: string = "Ajouter un PV de réception définitive";
  files: any[] = [];
  filesContent: any;
  inFiles: any[] = [];
    
  // ===== ÉDITEURS =====
  editorConfig: AngularEditorConfig = {
    editable: true,
    spellcheck: true,
    height: 'auto',
    minHeight: '250px',
    maxHeight: 'auto',
    width: 'auto',
    minWidth: '0',
    translate: 'yes',
    enableToolbar: true,
    showToolbar: true,
    placeholder: 'Entrez le texte ici...',
    defaultParagraphSeparator: '',
    defaultFontName: '',
    defaultFontSize: '',
    fonts: [
      { class: 'arial', name: 'Arial' },
      { class: 'times-new-roman', name: 'Times New Roman' },
      { class: 'calibri', name: 'Calibri' },
      { class: 'comic-sans-ms', name: 'Comic Sans MS' }
    ],
    customClasses: [
      { name: 'quote', class: 'quote' },
      { name: 'redText', class: 'redText' },
      { name: 'titleText', class: 'titleText', tag: 'h1' }
    ],
    toolbarPosition: 'top',
    toolbarHiddenButtons: [
      ['bold', 'italic'],
      ['link', 'unlink', 'customClasses', 'insertImage', 'insertVideo', 'removeFormat', 'toggleEditorMode'],
      ['fontSize']
    ]
  };

  objetEditorConfig: AngularEditorConfig = {
    ...this.editorConfig,
    minHeight: '200px',
    toolbarHiddenButtons: [
      ['undo', 'redo', 'strikeThrough', 'subscript', 'superscript'],
      ['bold', 'italic'],
      ['link', 'unlink', 'customClasses', 'insertImage', 'insertVideo', 'removeFormat', 'toggleEditorMode', 'insertHorizontalRule'],
      ['fontSize'],
    ]
  };

  redactionEditorConfig: AngularEditorConfig = {
    ...this.editorConfig,
    minHeight: '300px',
    placeholder: 'Entrez le contenu ici...',
    toolbarHiddenButtons: [
      ['insertImage', 'insertVideo'],
    ]
  };
  
  constructor(
    private emitter: EmitterService,
    private formBuilder: FormBuilder,
    private activeModal: NgbActiveModal,
    private pvService: PvExecutionService,
    private uploadService: FolderUploadService
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.pv = this.modalRefData?.pv ?? null;
    this.edit = this.modalRefData?.edit ?? false;
    this.projet = this.modalRefData?.projet ?? null;

    if (this.projet && this.projet.uuid) {
      this.form.get('projet').setValue(this.projet.uuid);
    }
    
    if (this.edit) {
      this.title = this.pv ? `Modifier le PV: ${this.pv.libelle}` : "Ajouter un PV de réception définitive";
      this.editForm()
    }
  }

  initForm() {
    this.form = this.formBuilder.group({
      uuid: [null],
      id: [null],
      reunion: [null],
      libelle: [null, [Validators.required]],
      date: [null],
      heureD: [null],
      heureF: [null],
      presidentSeance: [null],
      secretaireSeance: [null],
      objet: [null, [Validators.required]],
      ordreJour: [null],
      description: [null],
      redaction: [null],
      selectedStructures: [[]],
      structures: this.formBuilder.array([]),
      participants: this.formBuilder.array([]),

      type: ["RECEPTION_DIFINITIVE", [Validators.required]],
      brouillon: [null],
      visite: [null],
      autreType: [null],
      dateReception: [null],
      lieu: [null],
      organismeInitiateur: [null],
      reserves: this.formBuilder.array([]),
      ordreJours: this.formBuilder.array([]),
      attachement: [null],
      decompte: [null],
      projet: [null],
    });
  }

  editForm() {
    if (this.edit) {
      // Patch valeurs principales
      this.pv.dateReception = DateHelperService.fromJsonDate(this.pv?.dateReception);
      this.form.patchValue(this.pv);

      // Projet et Réunion
      this.f['projet'].setValue(this.pv.projet ? this.pv.projet.uuid : null);

      // Fichiers
      this.filesContent = this.uploadService.onLoadFiles(this.pv.folder)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
    }
  }
  
  onConfirm(type: string): void {
    if (type === 'DRAF') {
      this.form.get('brouillon').setValue('OUI');
      this.onSubmit();
    } else if (type === 'SAVE') {
      this.submitted = true;
      if(this.form.invalid) {
        return
      }

      this.form.get('brouillon').setValue('NON');
      const swalWithBootstrapButtons = Swal.mixin({
        customClass: { confirmButton: "btn btn-primary ms-2", cancelButton: "btn btn-danger" },
        buttonsStyling: false
      });
      swalWithBootstrapButtons.fire({
        title: "Enregistrement",
        text: "Voulez-vous effectuer cet enregistrement ?",
        icon: "question",
        showCancelButton: true,
        confirmButtonText: `<i class="ri-save-3-line align-bottom"></i> Oui`,
        cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
        reverseButtons: true
      }).then((result) => {
        if (result.isConfirmed) {
          this.onSubmit();
        } else if (result.dismiss === Swal.DismissReason.cancel) {}
      });
    }
  }
  
  onSubmit() {
    this.loading = true;
    const form = this.form.getRawValue();
    const files = this.uploadService.getDataFolderUpload()
    const data = this.uploadService.onSaveFormData(form, files);

    this.pvService.add(data).subscribe(
      res => {
        if (res.status === 'success') {
          this.loading = false;
          if (this.form.value.uuid) {
            this.activeModal.close({type: 'Success', data: res.data});
            this.emitter.emit({action: 'PV_UPDATED', payload: res.data});
          } else {
            this.emitter.emit({action: 'PV_ADD', payload: res.data});
          }
          this.activeModal.close('Success');
        }
        this.emitter.stopLoading();
      }, error => { 
        this.submitted = false;
        this.loading = false;
      }
    );
  }

  onClose() {
    if (this.form.dirty) {
      const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
          confirmButton: "btn btn-primary ms-2",
          cancelButton: "btn btn-danger"
        },
        buttonsStyling: false
      });

      swalWithBootstrapButtons.fire({
        title: "Abandonner les modifications ?",
        icon: "question",
        html: `
          <h6>Voulez-vous vraiment quitter cette page ?</h6>
          <small>Des modifications non sauvegardées seront perdues si vous quittez le formulaire.</small>
        `,
        showCancelButton: true,
        confirmButtonText: "Oui, quitter",
        cancelButtonText: "Non, rester",
        reverseButtons: true
      }).then((result) => {
        if (result.isConfirmed) {
          this.activeModal.close('Cancel');
        } else if (result.dismiss === Swal.DismissReason.cancel) {
          swalWithBootstrapButtons.fire({
            title: "Annulé",
            text: "Vous êtes resté sur la page, vos modifications sont intactes.",
            icon: "info"
          });
        }
      });
    } else {
      this.activeModal.close('Cancel');
    }
  }
  get f() {return this.form.controls;}

}
