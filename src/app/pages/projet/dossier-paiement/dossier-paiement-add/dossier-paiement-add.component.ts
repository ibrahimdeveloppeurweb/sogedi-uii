import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AttachementProjet } from '@core/models/projet/attachement-projet';
import { Constat } from '@core/models/projet/constat';
import { Decompte } from '@core/models/projet/decompte';
import { DossierPaiement } from '@core/models/projet/dossier';
import { Projet } from '@core/models/projet/projet';
import { EmitterService } from '@core/services/extra/emitter.service';
import { AttachementProjetService } from '@core/services/projet/attachement-projet.service';
import { ConstatService } from '@core/services/projet/constat.service';
import { DecompteService } from '@core/services/projet/decompte.service';
import { DossierPaiementService } from '@core/services/projet/dossier.service';
import { ProjetService } from '@core/services/projet/projet.service';
import { environment } from '@env/environment';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-dossier-paiement-add',
  templateUrl: './dossier-paiement-add.component.html',
  styleUrl: './dossier-paiement-add.component.scss'
})
export class DossierPaiementAddComponent implements OnInit{
  @Input() modalRefData = {
    dossier: null,
    projet: null,
    edit: false,
  }
  form: FormGroup;
  title: string = 'Constituer un dossier de paiement';
  publicUrl = environment.publicUrl;

  projet: Projet;
  decompte: Decompte;
  dossier: DossierPaiement;
  attachement: AttachementProjet;
  constats: Constat[] = [];
  attachements: AttachementProjet[] = [];
  constat: Constat;
  edit: boolean = false;
  loading: boolean = false;
  submitted: boolean = false;
  theming = GlobalComponent.theming;
  validation = GlobalComponent.validation;

  file: any[] = [];
  inFile: any[] = [];
  files: any[] = [];
  inFiles: any[] = [];
  projetUuid: any;
  fileContent: any;
  filesContent: any;
  constructor(
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private activeModal: NgbActiveModal,
    private projetService: ProjetService,
    private constatService: ConstatService,
    private decompteService: DecompteService,
    private dossierService: DossierPaiementService,
    private attachementService: AttachementProjetService,
  ) {
    this.newForm();
  }

  ngOnInit(): void {
    this.dossier = this.modalRefData?.dossier ?? null;
    this.projet = this.modalRefData?.projet ?? null;
    this.edit = this.modalRefData?.edit ?? false;
    this.getConstats();
    if (this.edit) {
      this.title = `Modifier le dosseir de paiement N°: ${this.dossier?.numero}`;
      this.editForm()
    }

  }

  getConstats() {
    this.constatService.index(null, null, null, this.projet?.uuid).subscribe({
      next:(res) =>{
        this.constats = res;
      }, error:(err) => {
        Swal.fire('Opération écchouée', 'Erreur lors de la recuperation des constats', 'error');
        console.error(err);
      },
    });
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      numero: [null, [Validators.required]],
      attachement: [null, [Validators.required]],
      constat: [null, [Validators.required]],
      initiateur: ['SOGEDI']
    });
  }

  editForm() {

    if (this.edit) {
      this.form.patchValue(this.dossier);
      this.f['constat'].setValue(this.dossier.constat.uuid)
      this.loadAttachement(this.dossier.constat.uuid)
      this.f['attachement'].setValue(this.dossier.attachement.uuid)
      this.constat = this.dossier.constat;
      this.attachement = this.dossier.attachement;
      this.decompte = this.dossier.attachement.decompte;

    }
  }

  selectConstat($event){
    const uuid = $event.target.value
    this.constats.find(item => {
      if (item.uuid === uuid) {
        this.f['constat'].setValue(item.uuid);
        this.constat = item;
      }
    });
    this.loadAttachement(uuid)
  }

  loadAttachement(uuid){
    if (uuid) {
      this.attachementService.index(null, uuid).subscribe(res =>{
        this.attachements = res
      })
    } else {
      this.attachements = []
    }
  }

  selectAttachement($event){
    const uuid = $event.target.value
    this.attachements.find(item => {
      if (item.uuid === uuid) {
        this.f['attachement'].setValue(item.uuid);
        this.attachement = item;
        // return item;
      }
    });
    this.loadDecompte()
  }

  loadDecompte(){
    if (this.attachement.decompte) {
      this.decompteService.show(this.attachement.decompte.uuid).subscribe(res =>{
        this.decompte = res
      })
    }
  }
  loadConstat(){
    if (this.f['constat'].value) {
      this.constatService.show(this.f['constat'].value).subscribe(res =>{
        this.constat = res
      })
    }
  }
    
  onConfirm(): void {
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
  
  onSubmit() {
    this.loading = true;
    const form = this.form.getRawValue();

    this.dossierService.add(form).subscribe(
      res => {
        if (res.status === 'success') {
          this.loading = false;
          if (this.form.value.uuid) {
            this.emitter.emit({action: 'DOSSIER_UPDATE', payload: res.data});
          } else {
            this.emitter.emit({action: 'DOSSIER_CREATE', payload: res.data});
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
