import { CommandeService } from '@core/services/tiers/commande.service';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { Facture } from '@core/models/tiers/facture';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FactureService } from '@core/services/tiers/facture.service';
// import { ValidatorsEnums } from '@theme/enums/validators.enums';
import { DateHelperService } from '@core/helpers/date-helper.service';
// import { Globals } from '@theme/shared/utils/globals';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { FournisseurService } from '@core/services/tiers/fournisseur.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { Fournisseur } from '@core/models/tiers/fournisseur';
import { Commande } from '@core/models/tiers/commande';
import { ReceptionService } from '@core/services/tiers/reception.service';
import { Reception } from '@core/models/tiers/reception';
import Swal from 'sweetalert2';
import { SharedModule } from "../../../../shared/shared.module";
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-facture-add',
  templateUrl: './facture-add.component.html',
  styleUrls: ['./facture-add.component.scss']
})
export class FactureAddComponent implements OnInit {
  title: string = 'Enregistrer une nouvelle facture fournisseur';
  modalRefData: any;
  facture: Facture;
  form!: UntypedFormGroup;
  edit: boolean = false;
  submit: boolean = false;
  loading: boolean = false;
  submitted: boolean = false;
  // required = Globals.required;
  validation = GlobalComponent.validation;
  options = [];
  totalRemise: number = 0;
  totalHt: number = 0;
  totalTtc: number = 0;
  totalTva: number = 0;
  total: number = 0;
  libelle: string = '';
  fournisseur: Fournisseur
  commandes: Commande[] = []
  selectedCommande: Commande;
  selectedReception: Reception;
  receptions: Reception[] = []
  file: any[] = [];
  inFile: any[] = [];
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;
  fileContent: any;
  uuid: any;

  constructor(
    // public modal: NgbActiveModal,
    // private formBuild: FormBuilder,
    private formBuilder: UntypedFormBuilder,
    private emitter: EmitterService,
    private activeModal: NgbActiveModal,
    private factureService: FactureService,
    private commandeService: CommandeService,
    private receptionService: ReceptionService,
    private uploadService: FolderUploadService,
    private fournisseurService: FournisseurService,
  ) {
    this.uuid = this.fournisseurService.uuid;
    this.edit = this.factureService.edit;
    this.facture = this.factureService.getFacture();
    // this.title = (!this.edit) ? '' : 'Modifier la facture ' + this.facture.libelle ;
    this.initForm();
    this.commandeService.index(this.uuid).subscribe(res => { return this.commandes = res; }, error => {});
    this.receptionService.index(this.uuid, null).subscribe(res => { return this.receptions = res; }, error => {});
  }

  ngOnInit() {
    this.editForm();
    this.edit = this.modalRefData?.edit;
    this.facture = this.modalRefData?.facture;
    if (this.edit) {
      this.title = this.facture ? `Modifier la facture: ${this.facture.libelle}` : "Enregistrer une nouvelle facture fournisseur";
      this.editForm()
    }
  }

  // newForm() {
  //   this.form = this.formBuild.group({
  //     libelle: [null, [Validators.required]],
  //     date: [null,[Validators.required]],
  //     commande: [null,[Validators.required]],
  //     reception: [null],
  //     montant: [null]
  //   })
  // }

  /**
   * Form Validation
   */
  initForm(): void {
    this.form = this.formBuilder.group({
      libelle: [null, [Validators.required]],
      date: [null,[Validators.required]],
      commande: [null,[Validators.required]],
      reception: [null],
      montant: [null]
    });
  }

  editForm() {
    if (this.edit) {
      const data = { ...this.factureService.getFacture() }
      // this.f['libelle'].setValue(data.libelle)
      // this.f['commande'].setValue(data.commande.uuid)
      // this.f['reception'].setValue(data.reception.uuid)
      this.f['libelle'].setValue(data.libelle)
      this.f['commande'].setValue(data.commande.uuid)
      this.f['reception'].setValue(data.reception.uuid)
      data.date = DateHelperService.getFormatFrenchDate(data.date);
      this.form.patchValue(data)
      this.filesContent = this.uploadService.onLoadFiles(data.folder);
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
    }
  }

  selectCommande(uuid) {
    if (uuid) {
      this.f['commande'].setValue(uuid);
      this.selectedCommande = this.getCommande(uuid);
      this.receptionService.index(null, uuid).subscribe((res: any) => {
        this.receptions = res
      }, error => {})
    } else {
      this.f['commande'].setValue(null);
      this.receptions = [];
    }
  }

  selectReception(uuid) {
    if (uuid) {
      this.f['reception'].setValue(uuid);
      this.selectedReception = this.getReception(uuid);
      // this.f['montant'].setValue(this.selectedCommande.totalGeneral * this.selectedReception.prc / 100);
      if (this.f && this.f['montant'] && this.selectedCommande && this.selectedReception) {
        const montant = (this.selectedCommande.totalGeneral || 0) * (this.selectedReception.prc || 0) / 100;
        this.f['montant'].setValue(montant);
      }
    } else {
      this.f['reception'].setValue(null);
    }
  }

  // setAgentUuid(uuid) {
  //   if (uuid) {
  //     this.f['agent'].setValue(uuid);
  //     this.getAgents()
  //     this.isAgent = true;
  //   } else {
  //     this.f['agent'].setValue(null);
  //     this.agent = null;
  //     this.isAgent = false;
  //   }
  // }

  getCommande(uuid) {
    const commande = this.commandes.find(elt => elt.uuid === uuid);
    return commande;
  }

  getReception(uuid) {
    const reception = this.receptions.find(elt => elt.uuid === uuid);
    return reception;
  }

  onConfirm() {
    this.submitted = true;
    if(this.form.invalid) {
      return
    }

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

  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      const files = this.uploadService.getDataFolderUpload()
      const file = this.uploadService.getDataFileUpload()
      const data = this.uploadService.onSaveFormData(form, files, file);
      this.factureService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.activeModal.close('new');
            // this.modal.dismiss();
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'FACTURE_UPDATED', payload: res.data });
            } else {
              this.emitter.emit({ action: 'FACTURE_ADD', payload: res.data });
            }
          }
          this.emitter.stopLoading();
        },
        error => {});
    } else {
      return;
    }
  }

  checkUploadedFiles() {
    console.log('Checking uploaded files')
    console.log("File length",this.files.length, "is valid", this.files.length > 0)
    console.log("InFiles", this.inFiles.length, "is valid", this.inFiles.length > 0);

    return this.files.length > 0 || this.inFiles.length > 0;
  }

  close() {
    this.activeModal.close('Close');
  }
  get f() {return this.form.controls;}
  get roles() { return this.form.get('roles') as FormArray; }

}
