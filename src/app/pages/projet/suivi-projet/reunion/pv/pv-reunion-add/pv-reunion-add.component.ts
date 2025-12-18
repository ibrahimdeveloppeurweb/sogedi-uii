import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { Projet } from '@core/models/projet/projet';
import { PvExecution } from '@core/models/projet/pv-execution';
import { ReunionChantier } from '@core/models/projet/reunion-chantier';
import { Agent } from '@core/models/rh/agent';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { ProjetService } from '@core/services/projet/projet.service';
import { PvExecutionService } from '@core/services/projet/pv-execution.service';
import { ReunionChantierService } from '@core/services/projet/reunion-chantier.service';
import { AgentService } from '@core/services/rh/agent.service';
import { AngularEditorConfig } from '@kolkov/angular-editor';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-pv-reunion-add',
  templateUrl: './pv-reunion-add.component.html',
  styleUrl: './pv-reunion-add.component.scss'
})
export class PvReunionAddComponent implements OnInit {
  modalRefData = {
    pv: null,
    edit: false,
    projet: null,
    reunion: null
  }
  agent: Agent;
  projet: Projet;
  pv: PvExecution;
  form!: FormGroup;
  agents: Agent[] = [];
  edit: boolean = false;
  loading: boolean = false;
  reunion: ReunionChantier;
  participantSelected: any;
  structureItems: any[] = []
  submitted: boolean = false;
  currentReunion: ReunionChantier;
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
  reunionSelected: any;
    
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
    private reunionService: ReunionChantierService
  ) {
    this.initForm();
    this.onLoadAgents();
  }

  ngOnInit(): void {
    this.pv = this.modalRefData?.pv ?? null;
    this.edit = this.modalRefData?.edit ?? false;
    this.projet = this.modalRefData?.projet ?? null;
    this.reunion = this.modalRefData?.reunion ?? null;

    if (this.projet && this.projet.uuid) {
      this.form.get('projet').setValue(this.projet.uuid);
    }
    if (this.reunion && this.reunion.uuid) {
      this.form.get('reunion').setValue(this.reunion.uuid);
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

  initForm() {
    this.form = this.formBuilder.group({
      uuid: [null],
      id: [null],
      reunion: [null, [Validators.required]],
      libelle: [null, [Validators.required]],
      date: [null, [Validators.required]],
      heureD: [null, [Validators.required]],
      heureF: [null, [Validators.required]],
      presidentSeance: [null],
      secretaireSeance: [null],
      objet: [null, [Validators.required]],
      ordreJour: [null],
      description: [null],
      redaction: [null],
      selectedStructures: [[]],
      structures: this.formBuilder.array([]),
      participants: this.formBuilder.array([]),

      type: ["REUNION", [Validators.required]],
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
      this.currentReunion = this.pv?.reunion;

      // Conversion des dates et heures
      this.pv.date = DateHelperService.fromJsonDate(this.pv?.date);
      this.pv.heureD = DateHelperService.getFormatFrenchTime(this.pv?.heureD);
      this.pv.heureF = DateHelperService.getFormatFrenchTime(this.pv?.heureF);

      // Réunion sélectionnée
      this.reunionSelected = {
        title: this.pv?.reunion ? this.pv?.reunion.libelle : null,
        detail: this.pv?.reunion ? this.pv?.reunion.libelle : null,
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

      // Charger la liste des structures disponibles
      this.structureItems = this.pv.structures?.map(s => ({ nom: s.nom })) || [];

      // Charger les structures sélectionnées pour ng-select
      const selectedStructureNames = this.pv.structures?.map(s => s.nom) || [];
      this.f['selectedStructures'].setValue(selectedStructureNames);

      // Remplir le FormArray des structures
      this.structures.clear();
      selectedStructureNames.forEach(name => {
        this.structures.push(
          this.formBuilder.group({
            uuid: [null],
            id: [null],
            nom: [name]
          })
        );
      });

      // Projet et Réunion
      this.f['projet'].setValue(this.pv.projet ? this.pv.projet.uuid : null);
      this.f['reunion'].setValue(this.pv.reunion ? this.pv.reunion.uuid : null);

      // Fichiers
      this.filesContent = this.uploadService.onLoadFiles(this.pv.folder)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
    }
  }


  onSelectReunion(event: string): void {
    if (event) {
      this.f['reunion'].setValue(event);
      this.onGetSingleReunion(event);
    } else {
      this.f['reunion'].setValue(null);
    }
  }
  
  onGetSingleReunion(reunionUuid: string) {
    this.reunionService.show(reunionUuid).subscribe({
      next: (res) => {
        if (res?.brouillon === 'OUI') {
          Swal.fire('Action impossible', 'Cette réunion est encore au brouillon. Veuillez finaliser son enregistrement avant d’ajouter un procès-verbal.', 'warning');
          this.form.reset();
          return;
        }
        if (!['TERMINE', 'EN COURS'].includes(res.status)) {
          Swal.fire('Action impossible', `Cette réunion est "${res.status}". Il est donc impossible d’ajouter un procès-verbal.`, 'warning');
          this.form.reset();
          return;
        }
        if (res?.pvExecutions.length > 0) {
          Swal.fire('Info', 'Cette réunion a déja des procès-verbaux. Veuillez finaliser son enregistrement avant d’ajouter un procès-verbal.', 'info');
        }

        this.currentReunion = res;

        this.f['libelle'].setValue(this.currentReunion?.libelle);
        this.f['heureD'].setValue(DateHelperService.getFormatFrenchTime(this.currentReunion?.heureD));
        this.f['heureF'].setValue(DateHelperService.getFormatFrenchTime(this.currentReunion?.heureF));
        this.f['ordreJour'].setValue(this.currentReunion?.ordreJour);

        if(this.currentReunion?.participants && this.currentReunion?.participants.length > 0) {
          this.currentReunion?.participants.forEach( item => {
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

  onStructuresChange(selected: any[]) {
    // Synchroniser le FormArray avec la sélection
    this.structures.clear();

    selected.forEach(item => {
      let name: string;

      // Si l'item est un objet (ajouté via addTag), prendre son .nom
      if (typeof item === 'object' && item.nom) {
        name = item.nom;
      } else {
        // Sinon c'est une chaîne
        name = item;
      }

      this.structures.push(
        this.formBuilder.group({
          uuid: [null],
          id: [null],
          nom: [name]
        })
      );
    });
  }

  onAddStructure(name: string): any {
    // Ajouter une structure personnalisée
    const newStructure = this.formBuilder.group({
      uuid: [null],
      id: [null],
      nom: [name]
    });

    this.structures.push(newStructure);

    // Retourner le nouvel élément pour ng-select
    return { nom: name, tag: true };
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
  get structures() { return this.form.get('structures') as FormArray };
  get ordreJours() { return this.form.get('ordreJours') as FormArray };
  get participants() { return this.form.get('participants') as FormArray };
  get structureNames(): string[] { return this.structures.value.map((s: any) => s.nom) }

}
