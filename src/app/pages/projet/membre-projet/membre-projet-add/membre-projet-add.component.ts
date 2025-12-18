import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Membre } from '@core/models/projet/membre';
import { Projet } from '@core/models/projet/projet';
import { Agent } from '@core/models/rh/agent';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { MembreService } from '@core/services/projet/membre.service';
import { ProjetService } from '@core/services/projet/projet.service';
import { AgentService } from '@core/services/rh/agent.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-membre-projet-add',
  templateUrl: './membre-projet-add.component.html',
  styleUrl: './membre-projet-add.component.scss'
})
export class MembreProjetAddComponent implements OnInit {
  form: FormGroup;
  modalRefData: any = {
    edit: false,
    membre: null,
    projet: null
  };
  title: string = '';
  edit: boolean = false;
  loading: boolean = false;
  submitted: boolean = false;
  theming = GlobalComponent.theming;
  validation = GlobalComponent.validation;
  typeRow = [
    { label: "INTERNE", value: "INTERNE" },
    { label: "EXTERNE", value: "EXTERNE" },
  ];
  boolResponse = [
    { label: "OUI", value: "OUI" },
    { label: "NON", value: "NON" },
  ];
  agent: Agent;
  membre: Membre;
  projet: Projet;
  agentSelected: any;

  constructor(
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private agentService: AgentService,
    private activeModal: NgbActiveModal,
    private membreService: MembreService,
    private projetService: ProjetService,
    private uploadService: FolderUploadService
  ) {
    this.newForm();

  }
  
  ngOnInit(): void {
    this.edit = this.modalRefData.edit ?? null;
    this.membre = this.modalRefData.membre ?? null;
    this.projet = this.modalRefData.projet ?? null;
    console.log(this.projet)
    this.title = (!this.edit) ? "Ajouter un membre au projet" : "Modifier le membre N° " + this.membre.numero;
    
    if(this.edit) {
      this.editForm();
    }
    this.f['projet'].setValue(this.projet?.uuid);
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      projet: [null],
      type: ['INTERNE', [Validators.required]],
      agent: [null, [Validators.required]],
      nom: [null, [Validators.required]],
      fonction: [null, [Validators.required]],
      contact: [null, [Validators.required]],
      email: [null, [Validators.required]],
      groupement: ['NON', [Validators.required]],
    });
  }

  editForm() {
    if (this.edit) {
      const data = this.membre;
      this.form.patchValue(data);
    }
  }
  setAgentUuid(uuid) {
    if (uuid) {
      this.agent = null;
      this.onLoadAgent(uuid);
    } else {
      this.agent = null;
      this.f.agent.setValue(null);
    }
  }

  onLoadAgent(uuid) {
    if(!this.agent) {
      this.agentService.show(uuid).subscribe((res: any) => {
        if (res) {
          if (res.contrat) {
            this.agent = res;
            this.f['agent'].setValue(uuid);
            this.f['nom'].setValue(res.nom);
            this.f['fonction'].setValue(res.contrat.fonction.libelle);
            this.f['contact'].setValue(res.contact);
            this.f['email'].setValue(res.email);
            this.f['groupement'].setValue('NON');
          } else {
            this.agentSelected = null;
            this.f['agent'].setValue(null);
            this.f['nom'].setValue(null);
            this.f['fonction'].setValue(null);
            this.f['contact'].setValue(null);
            this.f['email'].setValue(null);
            this.f['groupement'].setValue(null);
            Swal.fire(
              'Attention !',
              'Cet agent n\'a pas de contrat valide !',
              'warning'
            );
          }
        }
      });
    }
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
    this.loading = true;

    if (this.form.valid) {
      const form = this.form.getRawValue();
      const data = this.uploadService.onSaveFormData(form);

      const submittion = this.membreService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.loading = false;
            this.onCloseModal('Success');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'MEMBRE_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'MEMBRE_ADD', payload: res.data});
            }
          }
          this.emitter.stopLoading();
        }, error => { 
          this.submitted = false;
          this.loading = false;
        }
      );
    } else {
      return;
    }
  }

  onCloseModal(status?){
    this.activeModal.close(status);
    this.form.reset()
  }

  get f(): any { return this.form.controls; }
}