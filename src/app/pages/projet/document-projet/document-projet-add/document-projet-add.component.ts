import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { Document } from '@core/models/extra/document';
import { Agent } from '@core/models/rh/agent';
import { EmitterService } from '@core/services/extra/emitter.service';
import { CategorieDocumentService } from '@core/services/other/categorie-document.service';
import { DocumentService } from '@core/services/other/document.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { VersionDocumentService } from '@core/services/other/version-document.service';
import { ProjetService } from '@core/services/projet/projet.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-document-projet-add',
  templateUrl: './document-projet-add.component.html',
  styleUrl: './document-projet-add.component.scss'
})
export class DocumentProjetAddComponent implements OnInit {
  @Input() entityUuid: string
  @Input() modalRefData = {
    doc: null,
    projet: null,
    edit: false,
    newVersion: false,
  }

  title: string = ''
  submitted: boolean = false
  edit: boolean = false
  addNewVersion: boolean = false
  theming = GlobalComponent.theming;
  validation = GlobalComponent.validation;

  document: Document
  selectedMode: any
  selectedCategorie: any
  categories: any[] = []
  modesTransmission = [
    {label: 'Mail', value: 'MAIL'},
    {label: 'Courrier', value: 'COURRIER'}
  ]

  form: FormGroup

  file: any[] = []
  inFile: any[] = []
  fileContent: any

  selectedBoolean: boolean
  booleans = [
    {label: 'OUI', value: true},
    {label: 'NON', value: false}
  ]
  visibilities = [
    {label: 'INTERNE UNIQUEMENT', value: 'INTERNE'},
    {label: 'INTERNE ET EXTERNE', value: 'INTERNE_EXTERNE'}
  ]
  actors = [
    {label: 'MISSION DE CONTRÔLE', value: 'MISSION'},
    {label: 'ENTREPRISE DES TRAVAUX', value: 'TRAVAUX'}
  ]

  validateurSelected: Agent
  showValidateurInterneField: boolean = false
  showValidateurExterneField: boolean = false

  selectedVisibility: string
  selectedExternalActor: string

  actorsList: any[] = []

  constructor(
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    public modal: NgbActiveModal,
    private categorieDocumentService: CategorieDocumentService,
    private documentService: DocumentService,
    private uploadService: FolderUploadService,
    private versionDocumentService: VersionDocumentService,
    private projetService: ProjetService
  ) {
    this.edit = this.documentService.edit;
    this.edit = this.addNewVersion ? true : this.edit
    this.document = this.documentService.getDocument()
    this.addNewVersion = this.documentService.getNewVersion()

    console.log(this.edit)
    console.log(this.addNewVersion)

    this.categorieDocumentService.index().subscribe((res) => {
      if (res) {
        console.log(res)
        this.categories = res
      }
    })

    if (!this.entityUuid) {
      this.entityUuid = this.documentService.getEntityUuid()
    }

    console.log(this.entityUuid)

    this.title = this.edit ? "Modifier le document N°" + this.document.numDoc : "Ajouter un document"

    this.title = this.addNewVersion ? "Ajouter une nouvelle version du document N°" + this.document.numDoc : this.title

    this.newForm()
  }

  ngOnInit(): void {
    this.editForm()
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      numOrdre: [null, [Validators.required]],
      libelle: [null, [Validators.required]],
      categorie: [null, [Validators.required]],
      numDoc: [null, [Validators.required]],
      // version: [1, [Validators.required]],
      modeTransmission: ['MAIL', [Validators.required]],
      dateTransmission: [null, [Validators.required]],
      description: [null],
      entity: [this.entityUuid],
      document: [this.document ? this.document.uuid : null],
      visibilite: ['INTERNE', [Validators.required]],
      needValidation: [false, [Validators.required]],
      validateurs: [null],
      needExValidation: [false, [Validators.required]],
      externalActor: [null],
      externes: [null],
    })
  }

  editForm() {
    if (this.edit) {
      const data = { ...this.documentService.getDocument() }
      console.log(data)
      data.dateTransmission = DateHelperService.getFormatFrenchDate(data.dateTransmission)
      this.form.patchValue(data);
      this.selectedCategorie = data.categorie ? data.categorie.uuid :  null
    }
  }

  addCategorie(term: any) {
    return { uuid: term, libelle: term, tag: true }
  }

  onSubmit() {
    this.submitted = true;
    if (this.form.valid) {
      const form = this.form.value;
      console.log(form)
      const file = this.uploadService.getDataFileUpload()
      const data = this.uploadService.onSaveFormData(form, null, file);
      let service = null
      if (this.addNewVersion) {
        service = this.versionDocumentService
      } else {
        service = this.documentService
      }
      service.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.uploadService.setDataForFileUpload(null);
            this.modal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'DOCUMENT_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'DOCUMENT_ADD', payload: res.data});
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }

  // setValidateurUuid(uuid) {
  //   if (uuid) {
  //     this.f.validateur.setValue(uuid);
  //   }
  // }

  onChangeValidationNeedInterne(value) {
    if (value) {
      this.showValidateurInterneField = true
    } else {
      this.showValidateurInterneField = false
    }
  }

  onChangeValidationNeedExterne(value) {
    if (value) {
      this.showValidateurExterneField = true
    } else {
      this.showValidateurExterneField = false
    }
  }

  onChangeExternalActor($event) {
    console.log($event)
    let contrat
    let projet = this.projetService.show(this.entityUuid).subscribe((res) => {
      console.log(res)
      if (res) {
        if ($event === 'MISSION') {
          contrat = res.data.contratMission
        } else {
          contrat = res.data.contratEntreprise
        }

        if (contrat) {
          contrat.tiers.forEach((t) => {
            t.users.forEach((u) => {
              this.actorsList.push(u)
            })
          })

          if (contrat.chef) {
            contrat.chef.users.forEach((u) => {
              this.actorsList.push(u)
            })
          }
        }
      }
    })
  }

  onClose(){
    this.form.reset()
    this.modal.close('ferme');
  }

  get f() {return this.form.controls;}
}
