import { Os } from '@core/models/dmc/os';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { OsService } from '@core/services/dmc/os.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ContratMarche } from '@core/models/dmc/contrat-marche';
import { TypeOsService } from '@core/services/dmc/type-os.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProjetService } from '@core/services/projet/projet.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { CommandeService } from '@core/services/tiers/commande.service';
import { SousProjetService } from '@core/services/projet/sous-projet.service';
import { FournisseurService } from '@core/services/tiers/fournisseur.service';
import { ContratMarcheService } from '@core/services/dmc/contrat-marche.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { GlobalComponent } from 'src/app/global-component';
// import { DateHelperService } from '@core/theme/shared/utils/date-helper.service';

@Component({
  selector: 'app-ordre-add',
  templateUrl: './ordre-add.component.html',
  styleUrls: ['./ordre-add.component.scss']
})
export class OrdreAddComponent implements OnInit {

  typesContrats = [
    {libelle: 'Entreprise de travaux', value: 'ENTREPRISE_TRAVAUX'},
    {libelle: 'Mission de contrôle', value: 'MISSION_CONTROLE'},
  ]
  loading: boolean = false;
  os: Os
  contratM: ContratMarche
  title: string = ''
  form: FormGroup
  submit: Boolean = false
  edit: Boolean = false
  validation = GlobalComponent.validation;
  selectedFile: any
  public filesList = []
  file: any
  types: any[] = []
  selectedType: any
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;
  selectedContrat: any
  projet: any
  sousProjet: any
  showField: Boolean = false
  showDateDemarrageField: Boolean = false
  osTypeSelected: any
  commandes: any[]
  uuid: any;

  constructor(
    public modal: NgbActiveModal,
    private emitter: EmitterService,
    private formBuild: FormBuilder,
    private uploadService: FolderUploadService,
    private contratMarcheService: ContratMarcheService,
    private osService: OsService,
    private typeOsService: TypeOsService,
    private route: ActivatedRoute,
    private projetService: ProjetService,
    private commandeService: CommandeService,
    private fournisseurService: FournisseurService,
    private sousProjetService: SousProjetService,
    private toastr: ToastrService,
  ) {
    this.edit = this.osService.edit
    this.uuid = this.fournisseurService.uuid;
    this.contratM = this.contratMarcheService.getContrat()
    if (!this.contratM) {
      if (this.route.snapshot.params['id']) {
        this.contratMarcheService.show(this.route.snapshot.params['id']).subscribe((res) => {
          if (res) {
            this.contratM = res
          }
        })
      }

      this.projet = this.projetService.getProjet()
      this.sousProjet = this.sousProjetService.getSousProjet()
      console.log('this.sousProjet', this.sousProjet);
    }

    if (!this.contratM && (this.projet || this.sousProjet)) {
      this.showField = true
    }

    this.typeOsService.index().subscribe((res) => {
      if (res) {
        this.types = res
      }
    })

    this.title = 'Ajouter un ordre de service'
    this.newForm();
    this.commandeService.index(this.uuid).subscribe(res => { return this.commandes = res; }, error => {});
  }

  ngOnInit() {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      id: [null],
      uuid: [null],
      typeOs: [null, [Validators.required]],
      dateOs: [null, [Validators.required]],
      contratM: [null],
      typeContratM: [null],
      isTheStartingOs: [false, [Validators.required]],
      dateDemarrage: [null],
      commande: [null,[Validators.required]],
      tiers: [this.uuid],
    })
  }

  editForm() {
    // if (this.edit) {
    //   const data = {...this.osService.getOs()};
    //   console.log(data)
    //   this.contratM = data.contratM
    //   data.dateOs = data.dateOs ? DateHelperService.getFormatFrenchDateTime(data.dateOs) : null;
    //   data.dateDemarrage = data.dateDemarrage ? DateHelperService.getFormatFrenchDateTime(data.dateDemarrage) : null;
    //   this.selectedType = data.typeOs

    //   if (data.isTheStartingOs) {
    //     this.showDateDemarrageField = true
    //   }

    //   this.form.patchValue(data);
    //   this.selectedType = data.typeOs ? data.typeOs : null;
    //   this.osTypeSelected = data.typeOs ? data.typeOs : null;
    //   this.f.typeOs.setValue(data.typeOs ? data.typeOs.uuid : null)

    //   this.f.contratM.setValue(this.contratM ? this.contratM.uuid : data.contratM.uuid)
    //   this.f.typeContratM.setValue(data.contratM ? data.contratM.type : this.contratM.type)

    //   this.filesContent = this.uploadService.onLoadFiles(data.folder)
    //   this.files = this.filesContent.files;
    //   this.inFiles = this.filesContent.inFiles;
    // }
  }

  setType(value) {
    if (value) {
      this.typeOsService.show(value).subscribe((res) => {
        if (res) {
          this.selectedType = res
          this.f['typeOs'].setValue(res.uuid)
        } else {
          this.f['typeOs'].setValue(null)
        }
      })
    }
  }

  onLoadOsType(uuid) {
    if(!this.osTypeSelected){
      this.typeOsService.show(uuid).subscribe((res) => {
        if (res) { this.osTypeSelected = res  }
      })
    }
  }

  setTypeUuid(uuid) {
    if (uuid) {
      this.f['typeOs'].setValue(uuid)
      this.onLoadOsType(uuid)
    } else {
      this.osTypeSelected = null
      this.f['typeOs'].setValue(null)
    }
  }

  setIsStartingOs(value) {
    if (value) {
      this.showDateDemarrageField = true
    } else {
      this.showDateDemarrageField = false
    }
  }

  setContratM(value) {
    if (value) {
      if(this.projet){
        if (value === 'ENTREPRISE_TRAVAUX') {
          let contrat = this.projet.contratEntreprise
          if (contrat) {
            this.contratMarcheService.show(contrat.uuid).subscribe((res) => {
              if (res) {
                this.selectedContrat = res.data
                this.contratM = this.selectedContrat
                this.f['contratM'].setValue(res.uuid)
              } else {
                this.f['contratM'].setValue(null)
              }
            })
          } else {
            this.toastr.warning(
              'Ce projet n\'a pas de contrat d\'entreprise des travaux.',
              'Attention', {
              progressBar: true,
              tapToDismiss: true,
              timeOut: 5000,
              easeTime: 2000
            })
          }
        } else if (value === 'MISSION_CONTROLE') {
          let contrat = this.projet.contratMission
          if (contrat) {
            this.contratMarcheService.show(contrat.uuid).subscribe((res) => {
              if (res) {
                this.selectedContrat = res.data
                this.contratM = this.selectedContrat
                this.f['contratM'].setValue(res.uuid)
              } else {
                this.f['contratM'].setValue(null)
              }
            })
          } else {
            this.toastr.warning(
              'Ce projet n\'a pas de contrat de mission de contrôle.',
              'Attention', {
              progressBar: true,
              tapToDismiss: true,
              timeOut: 5000,
              easeTime: 2000
            })
          }
        }
      }

      if(this.sousProjet){
        this.setContratMSousProjet(value);
      }
    }
  }

  setContratMSousProjet(value) {
    let contratET;
    let contratMC;

    this.sousProjet.contrats.forEach(elt => {
        if(elt.detail === 'ENTREPRISE_TRAVAUX'){
          contratET = elt;
        }
        if(elt.detail === 'MISSION_CONTROLE'){
          contratMC = elt;
        }
    });

    if (value) {
      if (value === 'ENTREPRISE_TRAVAUX') {
        //let contrat = this.sousProjet.contratEntreprise
        if (contratET) {
          this.contratMarcheService.show(contratET.uuid).subscribe((res) => {
            if (res) {
              this.selectedContrat = res.data
              this.contratM = this.selectedContrat
              this.f['contratM'].setValue(res.uuid)
            } else {
              this.f['contratM'].setValue(null)
            }
          })
        } else {
          this.toastr.warning(
            'Ce sous projet n\'a pas de contrat d\'entreprise des travaux.',
            'Attention', {
            progressBar: true,
            tapToDismiss: true,
            timeOut: 5000,
            easeTime: 2000
          })
        }
      } else if (value === 'MISSION_CONTROLE') {
        //let contrat = this.sousProjet.contratMission
        if (contratMC) {
          this.contratMarcheService.show(contratMC.uuid).subscribe((res) => {
            if (res) {
              this.selectedContrat = res.data
              this.contratM = this.selectedContrat
              this.f['contratM'].setValue(res.uuid)
            } else {
              this.f['contratM'].setValue(null)
            }
          })
        } else {
          this.toastr.warning(
            'Ce sous projet n\'a pas de contrat de mission de contrôle.',
            'Attention', {
            progressBar: true,
            tapToDismiss: true,
            timeOut: 5000,
            easeTime: 2000
          })
        }
      } else {
        this.f['contratM'].setValue(null)
      }
    }
  }

  onClose() {
    this.form.reset()
    this.modal.close('ferme');
  }

  onSubmit() {
    this.submit = true;
    // this.f.contratM.setValue(this.contratM ? this.contratM.uuid : null)
    if (this.form.valid) {
      const form = this.form.getRawValue();
      const files = this.uploadService.getDataFolderUpload()
      const file = this.uploadService.getDataFileUpload()
      const data = this.uploadService.onSaveFormData(form, files, file);
      this.osService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.uploadService.setDataForFolderUpload(null);
            this.uploadService.setDataForFileUpload(null);
            this.modal.close('OS_ADD');
            if (this.edit) {
              this.emitter.emit({ action: 'OS_UPDATED', payload: res.data });
            } else {
              this.emitter.emit({ action: 'OS_ADD', payload: res.data });
            }
          }
          this.emitter.stopLoading();
        },
        error => { }
      );
    } else { return; }
  }

  get f() { return this.form.controls; }

  // close() {
  //   // this.activeModal.close('Close');
  //   this.activeModal.dismiss('Close');
  // }

}
