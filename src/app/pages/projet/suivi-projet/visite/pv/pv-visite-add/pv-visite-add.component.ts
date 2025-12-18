import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { Projet } from '@core/models/projet/projet';
import { PvExecution } from '@core/models/projet/pv-execution';
import { VisiteChantier } from '@core/models/projet/visite-chantier';
import { Agent } from '@core/models/rh/agent';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { ProjetService } from '@core/services/projet/projet.service';
import { PvExecutionService } from '@core/services/projet/pv-execution.service';
import { VisiteChantierService } from '@core/services/projet/visite-chantier.service';
import { AgentService } from '@core/services/rh/agent.service';
import { AngularEditorConfig } from '@kolkov/angular-editor';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-pv-visite-add',
  templateUrl: './pv-visite-add.component.html',
  styleUrl: './pv-visite-add.component.scss'
})
export class PvVisiteAddComponent implements OnInit {
  modalRefData = {
    pv: null,
    edit: false,
    projet: null,
    visite: null
  }
  agent: Agent;
  projet: Projet;
  pv: PvExecution;
  form!: FormGroup;
  agents: Agent[] = [];
  edit: boolean = false;
  loading: boolean = false;
  visite: VisiteChantier;
  participantSelected: any;
  structureItems: any[] = []
  submitted: boolean = false;
  currentVisite: VisiteChantier;
  theming = GlobalComponent.theming;
  validation = GlobalComponent.validation;
  title: string = "Ajouter une réunion chantier";
  files: any[] = [];
  filesContent: any;
  inFiles: any[] = [];
  statusPRow = [
    { label: "PRÉSENT", value: "PRESENT" },
    { label: "ABSENT", value: "ABSENT" },
    { label: "EXCUSÉ", value: "EXCUSE" },
    { label: "NON EXCUSÉ", value: "NON_EXCUSE" }
  ]

  // ===== SELECTIONS =====
  visiteSelected: any;
    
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
    private agentService: AgentService,
    private activeModal: NgbActiveModal,
    private projetService: ProjetService,
    private pvService: PvExecutionService,
    private uploadService: FolderUploadService,
    private visiteService: VisiteChantierService
  ) {
    this.initForm();
    this.onLoadAgents();
  }

  ngOnInit(): void {
    this.pv = this.modalRefData?.pv ?? null;
    this.edit = this.modalRefData?.edit ?? false;
    this.projet = this.modalRefData?.projet ?? null;
    this.visite = this.modalRefData?.visite ?? null;

    if (this.projet && this.projet.uuid) {
      this.form.get('projet').setValue(this.projet.uuid);
    }
    if (this.visite && this.visite.uuid) {
      this.form.get('visite').setValue(this.visite.uuid);
    }
    
    if (this.edit) {
      this.title = this.visite ? `Modifier la visite: ${this.visite.libelle}` : "Ajouter une visite chantier";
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

  initForm() {
    this.form = this.formBuilder.group({
      uuid: [null],
      id: [null],
      visite: [null, [Validators.required]],
      libelle: [null, [Validators.required]],
      date: [null, [Validators.required]],
      heureD: [null, [Validators.required]],
      heureF: [null, [Validators.required]],
      objet: [null, [Validators.required]],
      redaction: [null],
      participants: this.formBuilder.array([]),

      type: ["VISITE", [Validators.required]],
      brouillon: [null],
      projet: [null],
      autreType: [null],
      dateReception: [null],
      lieu: [null],
      ordreJour: [null],
      organismeInitiateur: [null],
      presidentSeance: [null],
      secretaireSeance: [null],
      description: [null],
      reserves: this.formBuilder.array([]),
      structures: this.formBuilder.array([]),
      ordreJours: this.formBuilder.array([]),
      attachement: [null],
      decompte: [null],
    });
  }

  editForm() {
    if (this.edit) {
      this.currentVisite = this.pv?.visite;

      // Conversion des dates et heures
      this.pv.date = DateHelperService.fromJsonDate(this.pv?.date);
      this.pv.heureD = DateHelperService.getFormatFrenchTime(this.pv?.heureD);
      this.pv.heureF = DateHelperService.getFormatFrenchTime(this.pv?.heureF);

      // Réunion sélectionnée
      this.visiteSelected = {
        title: this.pv?.visite ? this.pv?.visite.libelle : null,
        detail: this.pv?.visite ? this.pv?.visite.libelle : null,
      }

      // Patch valeurs principales
      this.form.patchValue(this.pv);

      // Remplir participants
      this.participants.clear();
      this.pv.participants?.forEach((item) => {
        this.participants.push(
          this.formBuilder.group({
            uuid: [item.uuid],
            id: [item.id],
            type: [item.type],
            nom: [item.nom],
            agent: [item.agent ? item.agent.uuid : null],
            fonction: [item.fonction],
            contact: [item.contact],
            entreprise: [item.entreprise],
            email: [item.email],
            status: [item.status],
            motifAbsence: [item.motifAbsence],
          })
        );
      });

      // Projet et Réunion
      this.f['projet'].setValue(this.pv.projet ? this.pv.projet.uuid : null);
      this.f['visite'].setValue(this.pv.visite ? this.pv.visite.uuid : null);

      // Fichiers
      this.filesContent = this.uploadService.onLoadFiles(this.pv.folder)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
    }
  }


  onSelectVisite(event: string): void {
    if (event) {
      this.f['visite'].setValue(event);
      this.onGetSingleViste(event);
    } else {
      this.f['visite'].setValue(null);
    }
  }
  
  onGetSingleViste(visiteUuid: string) {
    this.visiteService.show(visiteUuid).subscribe({
      next: (res) => {
        if (res?.brouillon === 'OUI') {
          Swal.fire('Action impossible', 'Cette réunion est encore au brouillon. Veuillez finaliser son enregistrement avant d’ajouter un procès-verbal.', 'warning');
          this.form.reset();
          return;
        }
        if (res?.pvExecutions.length > 0) {
          Swal.fire('Info', 'Cette réunion a déja des procès-verbaux. Veuillez finaliser son enregistrement avant d’ajouter un procès-verbal.', 'info');
        }

        this.currentVisite = res;

        this.f['libelle'].setValue(this.currentVisite?.libelle);
        this.f['heureD'].setValue(DateHelperService.getFormatFrenchTime(this.currentVisite?.heureD));
        this.f['heureF'].setValue(DateHelperService.getFormatFrenchTime(this.currentVisite?.heureF));

        if(this.currentVisite?.participants && this.currentVisite?.participants.length > 0) {
          this.currentVisite?.participants.forEach( item => {
            this.participants.controls.push(
              this.formBuilder.group({
                uuid: [null],
                id: [null],
                type: [item.type],
                nom: [item.nom],
                agent: [item.agent && item.agent.uuid ? item.agent.uuid : null],
                fonction: [item.fonction],
                contact: [item.contact],
                email: [item.email],
                entreprise: [item.entreprise],
                status: [item.status],
                motifAbsence: [item.motifAbsence],
              })
            )
          })
        }
      },
      error: (err) => {
        console.error('Erreur lors de la récupération de la réunion :', err);
        Swal.fire(
          'Erreur',
          'Impossible de récupérer les informations de la réunion. Veuillez réessayer plus tard.',
          'error'
        );
      }
    });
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
        status: ['PRESENT'],
        motifAbsence: [null],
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
  get participants() { return this.form.get('participants') as FormArray };

}
