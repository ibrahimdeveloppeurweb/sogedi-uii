import { Soumission } from '@core/models/dmc/soumission';
import { LotService } from '@core/services/dmc/lot.service';
import { Marche } from '@core/models/dmc/marche';
import { ActivatedRoute } from '@angular/router';
import { MarcheService } from '@core/services/dmc/marche.service';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { EmitterService } from '@core/services/extra/emitter.service';
// import { DateHelperService } from '@theme/shared/utils/date-helper.service';
// import { FolderUploadService } from '@core/services/folder-upload.service';
import Swal from 'sweetalert2/dist/sweetalert2.js';
// import { Globals } from '@theme/shared/utils/globals';
import { BsLocaleService } from 'ngx-bootstrap/datepicker';
import { defineLocale, frLocale } from 'ngx-bootstrap/chronos';
import { Lot } from '@core/models/dmc/lot';
import { Fournisseur } from '@core/models/tiers/fournisseur';
import { FournisseurService } from '@core/services/tiers/fournisseur.service';
import { SoumissionService } from '@core/services/dmc/soumission.service';

defineLocale('fr', frLocale);


@Component({
  selector: 'app-soumission-add',
  templateUrl: './soumission-add.component.html',
  styleUrls: ['./soumission-add.component.scss']
})
export class SoumissionAddComponent implements OnInit {
  title: string = '';
  form: FormGroup;
  edit: boolean = false;
  submit: boolean = false;
  marche: Marche
  tiersList: Fournisseur[] = []
  lots: Lot[] = []
  soumission: Soumission
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;

  types = [
    {label: 'Entité unique', value: 'UNIQUE'},
    {label: 'Groupement', value: 'GROUPEMENT'}
  ]

  isMultiple: Boolean = false
  dataSoumissionnaires: any
  soumissionnaireSelected: Fournisseur
  lotSelected: Lot
  ext: Boolean = false
  marcheSelected: Marche

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    // private uploadService: FolderUploadService,
    private localeService: BsLocaleService,
    private tiersService: FournisseurService,
    private marcheService: MarcheService,
    private lotService: LotService,
    private route: ActivatedRoute,
    private soumissionService: SoumissionService
  ) {
    this.localeService.use('fr');
    this.edit = this.soumissionService.edit;
    this.soumission = this.soumissionService.getSoumission()
    this.marche = this.marcheService.getMarche()

    if (this.marche) {
      this.lots = this.marche.lots
      // this.marcheService.getSoumissionnairesList(this.marche.uuid).subscribe((res) => {
      //   if (res) {
      //     this.tiersList = res
      //   }
      // })
      // this.tiersService.getList(this.marche.typeAO).subscribe((res) => {
      //   if (res) {
      //     this.tiersList = res
      //   }
      // })
    } else {
      this.ext = true
      this.lots = []
      // this.tiersService.getList().subscribe((res) => {
      //   if (res) {
      //     this.tiersList = res
      //   }
      // })
    }

    this.title = (!this.edit) ? 'Ajouter un soumissionsaire' : 'Modifier la soumission N ' + this.soumission.numero
    this.newForm();
  }

  ngOnInit(): void {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      // numero: [null, [Validators.required]],
      lot: [null, [Validators.required]],
      // soumissionnaire: [null, [Validators.required]],
      type: [null, [Validators.required]],
      soumissionnaires: [null, [Validators.required]],
      dateS: [null, [Validators.required]],
      heureS: [null, [Validators.required]],
      // documents: this.formBuild.array(this.itemDocument()),
    });

  }

  editForm() {
    if (this.edit) {
      const data = {...this.soumissionService.getSoumission()};
      // data.dateS = DateHelperService.getFormatFrenchDateTime(data.dateS);
      // data.heureS = DateHelperService.getFormatFrenchTime(data.heureS);

      // if (this.ext) {}

      this.form.patchValue(data);

      if (data.type === 'GROUPEMENT') {
        this.isMultiple = true
        const tab = [];
        data.soumissionnaires.forEach((item) => {
          tab.push(item.uuid)
        })
        this.dataSoumissionnaires = tab;
        this.f['soumissionnaires'].setValue(tab)
      } else {
        this.isMultiple = false

        this.f['soumissionnaires'].setValue(data.soumissionnaires[0].uuid)
        this.soumissionnaireSelected = data.soumissionnaires[0]
      }

      this.f['lot'].setValue(data.lot.uuid)
      this.lotSelected = data.lot

      // const documents = data.options;
      // if (documents) {
      //  documents.forEach((item) => {
      //    this.documents.push(
      //      this.formBuild.group({
      //        id: [item.id],
      //        uuid: [item.uuid],
      //        libelle: [item.libelle, [Validators.required]]
      //      })
      //    )
      //  })
      // }
      // this.filesContent = this.uploadService.onLoadFiles(data.folder)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
    }
  }

  itemDocument(): FormGroup[] {
    const arr: any[] = [];
    if (!this.edit) {
      arr.push(
        this.formBuild.group({
          id: [null],
          uuid: [null],
          libelle: [null, [Validators.required]]
        })
      )
    }
    return arr
  }
  addDocument() {
    return this.documents.push(
      this.formBuild.group({
        id: [null],
        uuid: [null],
        libelle: [null, [Validators.required]]
      })
    );
    ;
  }
  onDeleteDocument(document, i) {
    let uuid = document.controls['uuid'].value
    if (uuid) {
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
          this.soumissionService.getDeleteOption(uuid).subscribe((res: any) => {
            if (res.status === 'success') {
              this.documents.removeAt(i)
              Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
            }
          });
        }
      });
    } else {
      this.documents.removeAt(i)
    }
  }

  onChangeType(value) {
    if (value === 'GROUPEMENT') {
      this.isMultiple = true
    } else {
      this.isMultiple =  false
    }
  }

  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      // const form = this.form.value;
      // const files = this.uploadService.getDataFolderUpload()
      // const data = this.uploadService.onSaveFormData(form, files);
      // this.soumissionService.add(data).subscribe(
      //   res => {
      //     if (res.status === 'success') {
      //       this.uploadService.setDataForFileUpload(null);
      //       this.uploadService.setDataForFolderUpload(null);
      //       this.modal.close('SOUMISSION_ADD');
      //       if (this.form.value.uuid) {
      //         this.emitter.emit({action: 'SOUMISSION_UPDATED', payload: res.data});
      //       } else {
      //         this.emitter.emit({action: 'SOUMISSION_ADD', payload: res.data});
      //       }
      //     }
      //     this.emitter.stopLoading();
      //   },
      //   error => { });
    } else {
      return;
    }
  }

  onClose(){
    this.form.reset()
    this.modal.close('ferme');
  }

  setMarcheUuid(uuid) {
    if (uuid) {
      // this.marcheService.getSingle(uuid).subscribe((res) => {
      //   if (res) {
      //     this.marche = res
      //     this.marcheSelected =this.marche
      //     this.lots = this.marche.lots
      //   }
      // })
    }
  }

  get f() {return this.form.controls;}

  get documents() { return this.form.get('documents') as FormArray; }
}
