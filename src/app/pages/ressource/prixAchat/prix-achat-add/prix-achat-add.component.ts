import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { PrixAchat } from '@core/models/ressource/prix-achat';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { PrixAchatService } from '@core/services/ressource/prix-achat.service';
import { RessourceService } from '@core/services/ressource/ressource.service';
import { FournisseurService } from '@core/services/tiers/fournisseur.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-prix-achat-add',
  templateUrl: './prix-achat-add.component.html',
  styleUrl: './prix-achat-add.component.scss'
})
export class PrixAchatAddComponent implements OnInit {

  form: FormGroup;
  title: string = '';
  prixAchat: PrixAchat;
  edit: boolean = false;
  submit: boolean = false;
  file: any[] = [];
  inFile: any[] = [];
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;
  
  fileContent: any;
  Fournisseurs = []
  variation: number = 0
  prix = []
  montantHT: number = 0
  montantTTC: number = 0
  montantTVA: number = 0
    validation = GlobalComponent.validation;
  
  tvaRow = [
    {label: '0', value: 1},
    {label: '18', value: 18},
    {label: '20', value: 20},
    {label: '7,5', value: 7.5},
  ];
  uniteRow = [
    {label: 'Kg', value: 'Kg'},
    {label: 'L', value: 'L'},
  ];

  constructor(

    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private fournisseurService: FournisseurService,
    private uploadService: FolderUploadService,
    private emitter: EmitterService,
    private prixAchatService : PrixAchatService,
    private ressourceService: RessourceService
  ) {
    this.edit = this.prixAchatService.edit
    this.prixAchat = this.prixAchatService.getPrixAchat()
    const code = this.prixAchat ? this.prixAchat.code : 'Code non défini'
    this.title = (!this.edit) ? 'Ajouter un nouveau prix d\'achat' : 'Modifier du prix d\'achat ' + code ;
    this.fournisseurService.index(null, 'FONCTIONNEMENT', null).subscribe(res => {
      return this.Fournisseurs = res;
    })
    this.newForm();
    this.ressourceService.show(this.ressourceService.uuid).subscribe((res: any) => {
      this.f['unite'].setValue(res.data.unite)
    })
   }

  ngOnInit() {
    this.editForm()
  }

  onClose() {
    this.form.reset()
    this.modal.close('ferme');
  }

  get f() {return this.form.controls;}

  onForunisseur(uuid){
    if(uuid){
     this.prixAchatService.index(this.ressourceService.uuid, uuid).subscribe((res: any) => {
      if(res.data.length > 0){
        this.f['ancienPrix'].setValue(res.data[0].prixUnitaire)
        this.variation = this.f['prixUnitaire'].value - this.f['ancienPrix'].value
        this.f['variation'].setValue(this.variation)
      }else{
        this.f['ancienPrix'].setValue(0)
        this.variation = 0
        this.f['variation'].setValue(this.variation)
      }
     })
    }
  }

  newForm() {
    this.form = this.formBuild.group({
      id: [null],
      remise: [0],
      uuid: [null],
      date: [null],
      ancienPrix: [0],
      delailivraison: [0],
      montantHT : [this.montantHT],
      montantTTC: [this.montantTTC],
      montantTVA : [this.montantTVA],
      tva: [18, [Validators.required]],
      qteMin: [1],
      unite: [null, [Validators.required]],
      prixUnitaire: [0, [Validators.required]],
      ressource: [this.ressourceService.uuid],
      fournisseur: [null, [Validators.required]],
      variation: [this.variation]
    })
  }

  editForm(){
    if (this.edit) {
      const data = {...this.prixAchatService.getPrixAchat()};
      this.prixAchatService.show(data.uuid).subscribe((res: any) => {
        this.form.patchValue(res.data);
        this.fournisseurService.index(null, 'FONCTIONNEMENT').subscribe(res => {
          this.Fournisseurs = res
        })
        this.f['fournisseur'].setValue(res.data.fournisseur.uuid)
        this.f['date'].setValue(DateHelperService.getFormatFrenchDateTime(res.data.date));
        this.f['delailivraison'].setValue(res.data.delai)
        this.f['ancienPrix'].setValue(res.data.ancien)
      })
    }
  }

  Oncalcul(){
    this.variation = this.f['prixUnitaire'].value - this.f['ancienPrix'].value
    this.montantHT = this.f['qteMin'].value * this.f['prixUnitaire'].value
    this.montantTVA = ( this.montantHT * (this.f['tva'].value / 100))
    this.montantTTC = this.montantHT + this.montantTVA
    this.f['montantHT'].setValue(this.montantHT)
    this.f['montantTVA'].setValue(this.montantTVA)
    this.f['montantTTC'].setValue(this.montantTTC)
    this.f['variation'].setValue(this.variation)
  }

  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      const files = this.uploadService.getDataFolderUpload()
      const data = this.uploadService.onSaveFormData(form, files, null);
      this.prixAchatService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'PRIXACHAT_UPDATED', payload: res.data });
            } else {
              this.emitter.emit({ action: 'PRIXACHAT_ADD', payload: res.data });
            }
          }
          this.emitter.stopLoading();
        },
        error => { }
        );
    } else {
      return;
    }
  }
}
