import Swal from 'sweetalert2/dist/sweetalert2.js';
// import { WizardComponent } from 'angular-archwizard';
// import { Globals } from '@theme/shared/utils/globals';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Plainte } from '@core/models/plainte/plainte';
import { EmitterService } from '@core/services/extra/emitter.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { PlainteService } from '@core/services/plainte/plainte.service';

@Component({
  selector: 'app-plainte-add',
  templateUrl: './plainte-add.component.html',
  styleUrls: ['./plainte-add.component.scss']
})
export class PlainteAddComponent implements OnInit {

  // @ViewChild(WizardComponent, { static: false }) public wizard: WizardComponent;
  form: FormGroup;
  title: string = '';
  edit: boolean = false;
  submit: boolean = false;
  // required = Globals.required;
  plainte: Plainte
  residuelSelected: any
  recasementSelected: any
  plaingnantSelected: any
  selectedFiles: FileList[] = [] = [];
  public filesList = [];
  filePieceName: any;
  dataPiece: any = []

  civiliteRow = [
    {label: "Monsieur", value: "Mr"},
    {label: "Madame", value: "Mme"},
    {label: "Mademoiselle", value: "Mlle"},
    ]

  pieceRow = [
    { label: 'Carte d\'identité', value: 'CNI' },
    { label: 'Attestation d\'identité', value: 'ATTESTATION' },
    { label: 'Carte Consulaire', value: 'CATRE_CONSULAIRE' },
    { label: 'Passeport', value: 'PASSEPORT' },
    { label: 'Permis de conduire', value: 'PERMIS_CONDUIRE' },
    { label: 'Autres pieces', value: 'AUTRE' }
  ];
  file: any[] = [];
  files: any[] = [];
  inFile: any[] = [];
  inFiles: any[] = [];
  filesContent: any;

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private plainteService: PlainteService,
    private uploadService: FolderUploadService
  ) {
    this.edit = this.plainteService.edit;
    this.plainte = this.plainteService.getPlainte();
    this.title = (!this.edit) ? 'Ajouter une plainte ' : 'Modifier la plainte ' + this.plainte.code;

    this.newForm();
  }

  ngOnInit() {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      code:[null],
      new: ['OUI'],
      plaingnant: [null],
      anonyme: ['NON'],
      civilite: [null],
      nom: [null],
      sexe: [null],
      dateN: [null],
      lieuN: [null],
      brouillon: ['OUI'],
      nationalite: [null],
      pays: [null],
      ville: [null],
      commune: [null],
      quartier: [null],
      email: [null],
      adresse: [null],
      contact: [null],
      natureP: [null],
      pieceF: [null],
      numPiece: [null],
      urgence:['NON'],
      nomUrgence:[null],
      contactUrgence:[null],

      objet:[null],
      isSite:['NON'],
      plainteR:[null],
      communeP:[null],
      quartierP:[null],
      recasment:[null],
      residuel:['NON'],
      description:[null]
    })
  };
  editForm(){
    if (this.edit) {
      const  data = {...this.plainteService.getPlainte().plaingnant,...this.plainteService.getPlainte()};
      this.form.patchValue(data);
      this.filesContent = this.uploadService.onLoadFiles(data.folder)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
    }
  }
  setPlaingnantUuid(uuid) {
    // if (uuid) {
    //   this.f.plaingnant.setValue(uuid);
    // } else {
    //   this.f.plaingnant.setValue(null);
    // }
  }
  setRecasementUuid(uuid) {
    // if (uuid) {
    //   this.f.recasement.setValue(uuid);
    // } else {
    //   this.f.recasement.setValue(null);
    // }
  }
  setResiduelUuid(uuid) {
    // if (uuid) {
    //   this.f.plainteR.setValue(uuid);
    // } else {
    //   this.f.plainteR.setValue(null);
    // }
  }
  onSexe() {
    // if (this.f.civilite.value === 'Mr') {
    //   this.f.sexe.setValue('Masculin');
    // } else if (this.f.civilite.value === 'Mme') {
    //   this.f.sexe.setValue('Féminin');
    // } else if (this.f.civilite.value === 'Mlle') {
    //   this.f.sexe.setValue('Féminin');
    // }
  }

  uploadPieceFiles(files?) {
    this.selectedFiles = files.target.files;
    if (this.selectedFiles) {
      if (this.filesList.length != 0) {
        this.filesList = this.filesList.filter((file) => file.name !== " Piece plaingnant ")
      }
      this.filesList.push({
        'name': 'Piece plaingnant',
        'file': this.selectedFiles[0]
      })
      console.log(this.filesList);

      this.filePieceName = this.selectedFiles[0];
      this.selectedFiles = null;
      this.selectedFiles = null;
    }
  }

  onConfirme(brouillon) {
    // this.f.brouillon.setValue(brouillon)
    let text = ''
    let title = ''

    if (brouillon === 'OUI') {
      title = "Souhaitez-vous enregistrer la plainte en brouillon ?",
      text = "En enregistrant la plainte en mode brouillon, vous aurez la possibilité de la modifier à tout moment avant de la soumettre pour qualification."
    } else {
      title = "Souhaitez-vous enregistrer définitivement la plainte ?",
      text = "En enregistrant définitivement la plainte, vous n'aurez plus la possibilité de la modifier, et celle-ci sera envoyée directement en qualification."
    }

    Swal.fire({
      title: title,
      text: text,
      showCancelButton: true,
      confirmButtonText: '<i class="fas fa-check"></i> Oui',
      cancelButtonText: 'Non',
      confirmButtonColor: '#1bc943',
    }).then((result: any) => {
      if (result.dismiss) {
      } else {
        this.onSubmit();
      }
    });
  }
  onSubmit() {
    const form = this.form.value;
    const file = this.uploadService.getDataFileUpload()
    const files = this.uploadService.getDataFolderUpload()
    const data = this.uploadService.onSaveFormData(form, files, file);
    this.plainteService.add(data).subscribe(res => {
      if (res.status === 'success') {
        this.modal.close('new');
        if (this.form.value.uuid) {
          this.emitter.emit({ action: 'PLAINTE_UPDATED', payload: res.data });
        } else {
          this.emitter.emit({ action: 'PLAINTE_ADD', payload: res.data });
        }
      }
      this.emitter.stopLoading();
    }, error => {
    })
  }
  reset() {
    this.form.reset();
  }
  onClose() {
    this.form.reset()
    this.modal.close('ferme');
  }
  get f() { return this.form.controls; }
}


