import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { Projet } from '@core/models/projet/projet';
import { ReunionChantier } from '@core/models/projet/reunion-chantier';
import { Agent } from '@core/models/rh/agent';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { ProjetService } from '@core/services/projet/projet.service';
import { ReunionChantierService } from '@core/services/projet/reunion-chantier.service';
import { AgentService } from '@core/services/rh/agent.service';
import { AngularEditorConfig } from '@kolkov/angular-editor';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-reunion-add',
  templateUrl: './reunion-add.component.html',
  styleUrl: './reunion-add.component.scss'
})
export class ReunionAddComponent implements OnInit {
  modalRefData = {
    reunion: null,
    projet: null,
    edit: false
  }
  agent: Agent;
  projet: Projet;
  form!: FormGroup;
  agents: Agent[] = [];
  edit: boolean = false;
  loading: boolean = false;
  reunion: ReunionChantier;
  participantSelected: any;
  submitted: boolean = false;
  theming = GlobalComponent.theming;
  validation = GlobalComponent.validation;
  inputGroupText = 'Jour(s)';
  title: string = "Ajouter une réunion chantier";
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
      {class: 'arial', name: 'Arial'},
      {class: 'times-new-roman', name: 'Times New Roman'},
      {class: 'calibri', name: 'Calibri'},
      {class: 'comic-sans-ms', name: 'Comic Sans MS'}
    ],
    customClasses: [
      {
        name: 'quote',
        class: 'quote',
      },
      {
        name: 'redText',
        class: 'redText'
      },
      {
        name: 'titleText',
        class: 'titleText',
        tag: 'h1',
      },
    ],
    toolbarPosition: 'top',
    toolbarHiddenButtons: [
      ['bold', 'italic'],
      ['link', 'unlink', 'customClasses', 'insertImage', 'insertVideo', 'removeFormat', 'toggleEditorMode'],
      ['fontSize']
    ]
  }
  repetitionRow = [
    { label: "AUCUNE", value: "AUCUNE" },
    { label: "TOUS LES JOURS", value: "TOUS_JOURS" },
    { label: "TOUTES LES SEMAINES", value: "TOUTES_SEMAINES" },
    { label: "TOUS LES MOIS", value: "TOUS_MOIS" },
    { label: "TOUS LES ANS", value: "TOUS_ANS" }
  ];
  jours = [
    { label: "LUNDI", value: "LUNDI" },
    { label: "MARDI", value: "MARDI" },
    { label: "MERCREDI", value: "MERCREDI" },
    { label: "JEUDI", value: "JEUDI" },
    { label: "VENDREDI", value: "VENDREDI" },
    { label: "SAMEDI", value: "SAMEDI" },
    { label: "DIMANCHE", value: "DIMANCHE" }
  ];
  selectType = [
    { label: "LES JOURS DU MOIS", value: "PAR_JOUR_MOIS" },
    { label: "L'ORDRE DES JOURS", value: "PAR_ORDRE_JOUR" },
  ];
  ordreJours = [
    { label: "PRÉMIERS", value: "PREMIER" },
    { label: "DEUXIÈMES", value: "DEUXIEME" },
    { label: "TROISIÈMES", value: "TROISIEME" },
    { label: "QUATRIÈME", value: "QUATRIEME" },
    { label: "DERNIERS", value: "DERNIERS" },
  ];
  rappelRow = [
    { label: 'AUCUN', value: 'AUCUN' },
    { label: 'AU MOMENT DE LA RÉUNION', value: 'AU_MOMENT' },
    { label: '5 MINUTE AVANT', value: '5_MINUTE' },
    { label: '15 MINUTES AVANT', value: '15_MINUTE' },
    { label: '30 MINUTES AVANT', value: '30_MINUTE' },
    { label: '1 HEURE AVANT', value: '1_HEURE' },
    { label: '2 HEURES AVANT', value: '2_HEURE' },
    { label: '1 JOUR AVANT', value: '1_JOUR' },
    { label: '1 SEMAINE AVANT', value: '1_SEMAINE' },
  ];

  constructor(
    private emitter: EmitterService,
    private formBuilder: FormBuilder,
    private agentService: AgentService,
    private activeModal: NgbActiveModal,
    private projetService: ProjetService,
    private uploadService: FolderUploadService,
    private reunionService: ReunionChantierService,
  ) {
    this.initForm();
    this.onLoadAgents();
  }

  ngOnInit(): void {
    this.edit = this.modalRefData?.edit ?? false;
    this.projet = this.modalRefData?.projet ?? null;
    this.reunion = this.modalRefData?.reunion ?? null;
    if (this.projet && this.projet.uuid) {
      this.form.get('projet').setValue(this.projet.uuid);
    }
    
    if (this.edit) {
      this.title = this.reunion ? `Modifier la réunion: ${this.reunion.libelle}` : "Ajouter une réunion chantier";
      this.editForm()
    }
  }

  onLoadAgents() {
    this.agentService.index(null, null, null, false, "budget").subscribe({
      next: (data: Agent[]) => {
        this.agents = data;
      },
      error: (error) => { }
    });
  }

  /**
   * Form Validation
   */
  initForm(): void {
    this.form = this.formBuilder.group({
      uuid: [null],
      id: [null],
      journeeEntiere: [false],
      typeReunion: ["INSTANTANE", [Validators.required]],
      categorie: ["REALISATION", [Validators.required]],
      libelle: [null, [Validators.required]],
      autreCategorie: [null],
      dateD: [null, [Validators.required]],
      heureD: [null, [Validators.required]],
      dateF: [null, [Validators.required]],
      heureF: [null, [Validators.required]],
      duree: [null],
      lieu: [null, [Validators.required]],
      organismeInitiateur: [null],
      ordreJour: [null, [Validators.required]],
      description: [null],
      repetition: ['AUCUNE'],
      intervale: [1],
      jours: [null],
      typeRepetMens: [null],
      ordreJourRepetMens: [null],
      jourMoisRepetMens: [null],
      finRepetition: [null],
      rappel: ["AUCUN"],
      participants: this.formBuilder.array([]),
      type: ["REUNION", [Validators.required]],
      projet: [null],
      brouillon: [null],
    });
  }

  editForm(): void {
    this.reunion.dateD = DateHelperService.fromJsonDate(this.reunion?.dateD);
    this.reunion.dateF = DateHelperService.fromJsonDate(this.reunion?.dateF);
    this.reunion.heureD = DateHelperService.getFormatFrenchTime(this.reunion.heureD);
    this.reunion.heureF = DateHelperService.getFormatFrenchTime(this.reunion.heureF);
    this.reunion.dateProchaine = DateHelperService.fromJsonDate(this.reunion?.dateProchaine);
    this.reunion.finRepetition = DateHelperService.fromJsonDate(this.reunion?.finRepetition);
    
    this.form.patchValue(this.reunion);
    this.reunion.participants.forEach((item) => {
      this.participants.push(
        this.formBuilder.group({
          uuid: [item.uuid],
          id: [item.id],
          type: [item.type],
          nom: [item.nom],
          agent: [item.agent && item.agent.uuid ? item.agent.uuid : null],
          fonction: [item.fonction],
          contact: [item.contact],
          entreprise: [item.entreprise],
          email: [item.email],
        })
      );
    });
    
    this.f['projet'].setValue(this.reunion.projet ? this.reunion.projet.uuid : null);

    this.filesContent = this.uploadService.onLoadFiles(this.reunion?.folder)
    this.files = this.filesContent.files;
    this.inFiles = this.filesContent.inFiles;
  }

  onChangeCategorie() {
    if (this.form.value.categorie === 'AUTRE') {
      this.form.get('autreCategorie').setValidators([Validators.required]);
      this.form.get('autreCategorie').updateValueAndValidity();
    } else {
      this.form.get('autreCategorie').reset();
      this.form.get('autreCategorie').clearValidators();
      this.form.get('autreCategorie').updateValueAndValidity();
    }
  }

  onChangeJourneeEntiere() {
    if (this.form.value.journeeEntiere) {
      this.form.get('dateD').setValue(DateHelperService.fromJsonDate(new Date()));
      this.form.get('dateF').setValue(DateHelperService.fromJsonDate(new Date()));

      this.form.get('heureD').updateValueAndValidity();
      this.form.get('heureD').clearValidators();
      this.form.get('heureD').setValue(null);
      this.form.get('heureD').disable();

      this.form.get('heureF').updateValueAndValidity();
      this.form.get('heureF').clearValidators();
      this.form.get('heureF').setValue(null);
      this.form.get('heureF').disable();
      this.form.get('duree').setValue(1);
    } else {
      this.form.get('heureD').setValidators([Validators.required]);
      this.form.get('heureD').updateValueAndValidity();
      this.form.get('heureD').enable();
      this.form.get('heureF').setValidators([Validators.required]);
      this.form.get('heureF').updateValueAndValidity();
      this.form.get('heureF').enable();
      this.form.get('dateD').setValue(null);
      this.form.get('dateF').setValue(null);
      this.form.get('duree').setValue(null);
    }
  }

  onSelectRepetition() {
    const value = this.form.value.repetition;

    if(value === 'AUCUNE') {
      this.form.get('intervale').setValue(null)
      this.form.get('finRepetition').setValue(null)
      this.form.get('jours').setValue(null)
      this.form.get('typeRepetMens').setValue(null)
      this.form.get('jourMoisRepetMens').setValue(null)
      this.form.get('ordreJourRepetMens').setValue(null)
    } else if(value === 'TOUS_JOURS') {
      this.inputGroupText = "Jour(s)"
      this.form.get('jours').setValue(null)
      this.form.get('typeRepetMens').setValue(null)
      this.form.get('jourMoisRepetMens').setValue(null)
      this.form.get('ordreJourRepetMens').setValue(null)
    } else if(value === 'TOUTES_SEMAINES') {
      this.inputGroupText = "Semaine(s)"
      this.form.get('typeRepetMens').setValue(null)
      this.form.get('jourMoisRepetMens').setValue(null)
      this.form.get('ordreJourRepetMens').setValue(null)
    } else if(value === 'TOUS_MOIS') {
      this.inputGroupText = "mois"
    } else if(value === 'TOUS_ANS') {
      this.inputGroupText = "année(s)"
      this.form.get('jours').setValue(null)
      this.form.get('typeRepetMens').setValue(null)
      this.form.get('jourMoisRepetMens').setValue(null)
      this.form.get('ordreJourRepetMens').setValue(null)
    }
  }

  onSelectTypeRepet() {
    const value = this.form.value.typeRepetMens;
    if(value === 'PAR_JOUR_MOIS') {
      this.form.get('ordreJourRepetMens').setValue(null)
      this.form.get('jours').setValue(null)
    } else if(value === 'PAR_ORDRE_JOUR') {
      this.form.get('jourMoisRepetMens').setValue(null)
    } else {
      this.form.get('ordreJourRepetMens').setValue(null)
      this.form.get('jours').setValue(null)
      this.form.get('jourMoisRepetMens').setValue(null)
    }
  }

  onGetNumbers() {
    const numbers = [];
    for (let i = 1; i <= 31; i++) {
      numbers.push({ label: i.toString(), value: i });
    }
    return numbers;
  }

  onChangeDate() {
    if (this.form.value.dateD && this.form.value.dateF) {
      const dateD = new Date(this.form.value.dateD);
      const dateF = new Date(this.form.value.dateF);
      if (dateF < dateD) {
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: 'La date de fin ne peut pas être antérieure à la date de début.',
          confirmButtonText: 'OK'
        });
        this.form.get('dateF').setValue(null);
        this.form.get('heureF').setValue(null);
        this.form.get('duree').setValue(null);
        this.form.get('dateF').setErrors({ 'invalidDate': true });
      } else {
        this.form.get('dateF').setErrors(null);
        this.form.get('duree').setValue(this.onCalculNbreJour(this.form.value.dateD, this.form.value.dateF));
      }
    }
  }


  onAddParticipant() {
    this.participants.push(
      this.formBuilder.group({
        uuid: [null],
        id: [null],
        type: ['INTERNE'],
        nom: [null],
        agent: [null],
        fonction: [null],
        contact: [null],
        email: [null],
        entreprise: [null],
      })
    )
  }

  onDeleteParticipant(i) {
    this.participants.removeAt(i)
  }

  onSelectTypeParticipant(e, item) {
    const value = e.target.value;
    if(value === 'EXTERNE') {
      item.get('agent').setValue(null)
      item.get('fonction').setValue(null)
      item.get('contact').setValue(null)
      item.get('email').setValue(null)
      item.get('entreprise').setValue(null)
    } else {
      item.get('nom').setValue(null)
      item.get('fonction').setValue(null)
      item.get('contact').setValue(null)
      item.get('email').setValue(null)
      item.get('entreprise').setValue(null)
    }
  }

  setParticipantUuid(uuid, item) {
    if (uuid) {
      // Vérifier si l'agent est déjà sélectionné ailleurs
      const agentDejaSelectionne = this.participants.controls.some(ctrl => ctrl.get('agent').value === uuid && ctrl !== item);

      if (agentDejaSelectionne) {
        // Swal si agent déjà sélectionné
        Swal.fire(
          'Attention !',
          'Cet agent est déjà sélectionné comme participant.',
          'warning'
        );
        item.get('agent').setValue(null); // Réinitialise la sélection
        return;
      }

      // Si l'agent n’est pas encore sélectionné, continue
      this.agentService.show(uuid).subscribe((res: any) => {
        this.agent = res;

        if (res) {
          if (res.contrat) {
            item.get('agent').setValue(uuid);
            item.get('nom').setValue(this.agent.nom);
            item.get('fonction').setValue(this.agent.contrat.fonction.libelle);
            item.get('contact').setValue(this.agent.contact);
            item.get('email').setValue(this.agent.email);
          } else {
            this.agent = null;
            this.participantSelected = null;
            item.get('agent').setValue(null);

            Swal.fire(
              'Attention !',
              'Cet agent n\'a pas de contrat valide !',
              'warning'
            );
          }
        }
      });
    } else {
      item.get('agent').setValue(null);
    }
  }

  onCalculNbreJour(dateDebut: Date, dateFin: Date): number {
    const start = new Date(dateDebut);
    const end = new Date(dateFin);
    const timeDiff = end.getTime() - start.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
    return daysDiff + 1; // Inclure le jour de début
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
    this.reunionService.add(data).subscribe(
      res => {
        if (res.status === 'success') {
          this.loading = false;
          if (this.form.value.uuid) {
            this.activeModal.close({type: 'Success', data: res.data});
            this.emitter.emit({action: 'REUNION_UPDATED', payload: res.data});
          } else {
            this.emitter.emit({action: 'REUNION_ADD', payload: res.data});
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

  get f() { return this.form.controls; }
  get participants() { return this.form.get('participants') as FormArray };
}