
import { Component, Input, input, OnDestroy, OnInit } from '@angular/core';
import { FormGroup, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ValidatorsEnums } from '@core/enums/validators.enum';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { Annee } from '@core/models/setting/annee';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { AgentService } from '@core/services/rh/agent.service';
import { environment } from '@env/environment';
import { Subscription } from 'rxjs';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';
import { Location } from '@angular/common';
import moment from 'moment';


@Component({
  selector: 'app-agent-add',
  templateUrl: './agent-add.component.html',
  styleUrl: './agent-add.component.scss'
})
export class AgentAddComponent implements OnInit, OnDestroy {
  breadCrumbItems!: Array<{}>;
  step: any;
  @Input() agent!: any;
  modalRefData: any;
  annees: Annee[] = [];
  @Input() edit: boolean = false;
  form!: UntypedFormGroup;
  loading: boolean = false;
  submitted: boolean = false;
  toast = GlobalComponent.Toast;
  unsubscribe: Subscription[] = [];
  validation = GlobalComponent.validation;
  flatpickr = GlobalComponent.flatpickrOptions;
  title: string = "Ajouter un agent";
  typeRow = [
    { label: "EXECUTION", value: "EXECUTION" },
    { label: "FONCTIONNEMENT SOGEDI", value: "FONCTIONNEMENT_AGEROUTE" },
  ];
  files: any[] = [];
  filesContent: any;
  inFiles: any[] = [];
  id: any;
  isEditMode: boolean = false;

  publicUrl = environment.publicUrl;
  civilityRow = [
    { label: 'Monsieur', value: 'Mr' },
    { label: 'Madame', value: 'Mme' },
    { label: 'Mademoiselle', value: 'Mlle' }
  ];
  pieceRow = [
    { label: 'Carte d\'identité', value: 'CNI' },
    { label: 'Attestation d\'identité', value: 'ATTESTATION' },
    { label: 'Carte Consulaire', value: 'CATRE_CONSULAIRE' },
    { label: 'Passeport', value: 'PASSEPORT' },
    { label: 'Permis de conduire', value: 'PERMIS_CONDUIRE' },
    { label: 'Autres pieces', value: 'AUTRE' }
  ];
  maritalRow = [
    { label: 'Célibataire', value: 'CELIBATAIRE' },
    { label: 'Marié(e)', value: 'MARIE' },
    { label: 'Veuve/Veuf', value: 'VEUVE' }
  ];
  affinite = [
    { label: 'PERE', value: 'PERE' },
    { label: 'MERE', value: 'MERE' },
    { label: 'FRERE', value: 'FRERE' },
    { label: 'SOEUR', value: 'SOEUR' },
    { label: 'CONJOINT', value: 'CONJOINT' },
    { label: 'AUTRE', value: 'AUTRE' },
  ];
  regimeRow = [
    { label: 'Communauté de biens', value: 'COMMUNAUTE' },
    { label: 'Séparation de biens', value: 'SEPARATION' }
  ];
  file: any[] = [];
  inFile: any[] = [];
  fileContent: any;
  piecesJustificatives = [
    { label: 'Carte d\'identité (CNI) /Autre documents' },
    { label: 'Récépissé de mariage en cas de mariage légal' },
    { label: 'Pièce d\'identité du conjoint' },
    { label: 'Documents enfants dans le cas ou l\'agent a des enfants' },
    { label: 'Autre document' },
  ]


  constructor(
    private agentService: AgentService,
    private emitter: EmitterService,
    private formBuilder: UntypedFormBuilder,
    private uploadService: FolderUploadService,
    private dateHelperService: DateHelperService,
    private location: Location,
    private router: Router,
    private route: ActivatedRoute
  
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.step = 1;
    this.edit = this.modalRefData?.edit;
    this.agent = this.modalRefData?.agent;
    this.id = this.route.snapshot.paramMap.get('id');
    this.isEditMode = this.id !== 'new';
    if (this.isEditMode) {
      this.agentService.show(this.route.snapshot.params['id']).subscribe((res:any) => {
      if(res) {
        this.agent = res;
        this.edit =this.isEditMode
        if (this.edit) {
          this.title = this.agent ? `Modifier l' agent: ${this.agent.code}` : "Ajouter un agent";
          this.editForm()
          }
      }
     
    })
      
   }  
  }
   goBack() {
    this.location.back();
  }

  /**
   * Form Validation jhyuytyuu
   */
  initForm(): void {
    this.form = this.formBuilder.group({
      uuid: [null],
      id: [null],
      dateN: [null, [Validators.required]],
      lieuN: [null],
      nbrEnfant: [0],
      domicile: [null],
      autrePiece: [null],
      profession: [null, [Validators.required]],
      codePostal: [null],
      dateExpire: [null, [Validators.required]],
      cnps: [null],
      cmu: [null],
      situationMatrimoniale: ['CELIBATAIRE', [Validators.required]],
      nom: [null, [Validators.required]],
      matricule: [null, [Validators.required]],
      civilite: ['Mr', [Validators.required]],
      numPiece: [null, [Validators.required]],
      contact: [null, [Validators.required]],
      piece: ['CNI', [Validators.required]],
      dateEmission: [null, [Validators.required]],
      nationalite: [null, [Validators.required, Validators.pattern(ValidatorsEnums.name)]],
      sexe: [{ value: 'Masculin', disabled: true }],
      email: [null, [Validators.required, Validators.pattern(ValidatorsEnums.email)]],
      nomConjoint: [null],
      contactConjoint: [null],
      regime: ['COMMUNAUTE'],
      dateM: [null],
    });
  }

  editForm() {
    if (this.edit) {
      const data = { ...this.agent };
      console.log('dtata recu',data)

      data.dateN = DateHelperService.fromJsonDate(data.dateN);
      data.dateM = DateHelperService.fromJsonDate(data.dateM);
      data.dateEmission = DateHelperService.fromJsonDate(data.dateEmission);
      data.dateExpire = DateHelperService.fromJsonDate(data.dateExpire);
      this.form.patchValue(data);
      this.onSexe();
      this.f['situationMatrimoniale'].setValue(data.situationMatrimoniale)
      this.f['regime'].setValue(data.regime)
      this.filesContent = this.uploadService.onLoadFiles(this.agent.folder)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
      this.fileContent = this.uploadService.onLoadFile(this.agent.file)
      this.file = this.fileContent.file;
      this.inFile = this.fileContent.inFile;
    }
  }

//   convertToSlashDate(dateStr: string): string {
//   const datePart = dateStr.split(' ')[0]; // "17-05-1989"
//   const [day, month, year] = datePart.split('-');
//   return `${year}/${parseInt(month)}/${parseInt(day)}`;
// }

  onSexe() {
    if (this.f['civilite'].value === 'Mr') {
      this.f['sexe'].setValue('Masculin');
    } else if (this.f['civilite'].value === 'Mme') {
      this.f['sexe'].setValue('Féminin');
    } else if (this.f['civilite'].value === 'Mlle') {
      this.f['sexe'].setValue('Féminin');
    }
  }

  onConfirm() {
    this.submitted = true;
    if (this.form.invalid) {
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
      } else if (result.dismiss === Swal.DismissReason.cancel) { }
    });
  }

  onSubmit() {
    this.loading = true;

    if (this.form.valid) {
      const form = this.form.getRawValue();
      const files = this.uploadService.getDataFolderUpload()
      const data = this.uploadService.onSaveFormData(form, files);

      const submittion = this.agentService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.loading = false;
           this.router.navigateByUrl(`/admin/rh/agents`) 
          }
          this.emitter.stopLoading();
        }, error => {
          this.submitted = false;
          this.loading = false;
        }
      );

      this.unsubscribe.push(submittion);
    } else {
      return;
    }
  }

  close() {
    // this.activeModal.dismiss('Cancel');
  }

  onCheckContact() {
    if (this.f['contact'].value && this.f['contactConjoint'].value) {
      if (this.f['contact'].value === this.f['contactConjoint'].value) {
        Swal.fire(
          'Attention !',
          'Le contact de l\'agent doit être différent de celui du conjoint!',
          'warning'
        );
        this.form.get('contactConjoint').reset();
      }
    }
  }

  goToPreviousStep() {
    if (this.step > 1) {
      this.step--;
    }
  }

  goToNextStep() {
    if (this.step < 3) {    
      // this.stepInfo();
      this.step++;
    } else {
      this.step++;
    }
  }
    stepInfo() {
    const { modePaiement, typePaiement, montant, 
      heureD, heureF, debutP, finP, statusTemps 
    } = this.form.value;

    if (
      modePaiement &&
      typePaiement &&
      montant &&
      heureD &&
      heureF &&
      debutP &&
      finP &&
      statusTemps
    ) {
      this.step++;
    } else {
      console.warn("Veuillez remplir tous les champs de l'étape Salaire.");
    }
  }

  get f() { return this.form.controls; }

  ngOnDestroy(): void {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
  }
}
