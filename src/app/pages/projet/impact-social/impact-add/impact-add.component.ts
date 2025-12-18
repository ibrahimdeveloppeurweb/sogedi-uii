import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ImpactSocial } from '@core/models/projet/impact-social';
import { Projet } from '@core/models/projet/projet';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { ImpactSocialService } from '@core/services/projet/impact-social.service';
import { ProjetService } from '@core/services/projet/projet.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-impact-add',
  templateUrl: './impact-add.component.html',
  styleUrl: './impact-add.component.scss'
})
export class ImpactAddComponent implements OnInit{
onReset() {
throw new Error('Method not implemented.');
}
  projet: Projet;
  form: FormGroup;
  agentSelected: any;
  title: string = '';
  impact: ImpactSocial;
  edit: boolean = false;
  submit: boolean = false;
  loading:boolean = false;

  toast = GlobalComponent.Toast;
  theming = GlobalComponent.theming;
  validation = GlobalComponent.validation;
  flatpickr = GlobalComponent.flatpickrOptions;
  typeRow = [
    { label: "EMPLOIS DIRECT", value: "EMPLOIS DIRECT" },
    { label: "EMPLOIS INDIRECT", value: "EMPLOIS INDIRECT" }
  ];
  typeOuvrierRow = [
    { label: "NATIONAUX", value: "NATIONAUX" },
    { label: "NON NATIONAUX", value: "NON NATIONAUX" }
  ];
  genreRow = [
    { label: "MASCULIN", value: "M" },
    { label: "FEMININ", value: "F" }
  ];
  fonctionRow = [
    { label: "CADRE", value: "CADRE" },
    { label: "AGENT", value: "AGENT" },
    { label: "AGENT DE MAITRISE", value: "AGENT MAITRISE" },
    { label: "OUVRIER MANOEUVRE", value: "OUVRIER" },
    { label: "AUTRE", value: "AUTRE" }
  ];

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private projetService: ProjetService,
    private uploadService: FolderUploadService,
    private impactService: ImpactSocialService,
  ) {
    this.edit = this.impactService.edit;
    this.projet = this.projetService.getProjet();
    this.impact = this.impactService.getImpact();
    this.title = (!this.edit) ? "Ajouter un impact social" : "Modifier l'impact social N° " + this.impact.libelle;
    this.newForm();
  }

  ngOnInit() {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      libelle: [null, [Validators.required]],
      description: [null],
      projet: [this.projet],
      emplois: this.formBuild.array([]),
    });
  }
  editForm() {
    if (this.edit) {
      const data = {...this.impactService.getImpact()};
      this.emplois.controls = [];
      data.emplois.forEach((item) => {
        this.emplois.push(
          this.formBuild.group({
            uuid: [item.uuid],
            id: [item.id],
            typeE: [item.typeE],
            designation: [item.designation],
            typeO: [item.typeO],
            genre: [item.genre],
            fonction: [item.fonction],
            nombreJeune: [item.nombreJeune],
            nombreVieux: [item.nombreVieux],
          })
        );
      });
      this.form.patchValue(data);
      this.f.projet.setValue(data.projet ? data.projet.uuid : null);
    }
  }
  addEmplois() {
    this.emplois.push(
      this.formBuild.group({
        uuid: [null],
        id: [null],
        typeE: ["EMPLOIS DIRECT"],
        designation: [null],
        typeO: ["NATIONAUX"],
        genre: ["M"],
        fonction: ["AGENT"],
        nombreJeune: [null],
        nombreVieux: [null],
      })
    )
  }
  deleteEmplois(i) {
    this.emplois.removeAt(i)
  }
  onCalculEmplois() {
    // ***************** EMPLOYES *****************
    let totalEmploye = 0;
    let totalEmployeH = 0;
    let totalEmployeF = 0;

    // Jeunes employés (17-40 ans)
    let nbrJeuneEmploye = 0;
    let nbrJeuneEmployeH = 0;
    let nbrJeuneEmployeF = 0;
    let nbrJeuneIvoirienEmploye = 0;
    let nbrJeuneIvoirienEmployeH = 0;
    let nbrJeuneIvoirienEmployeF = 0;
    let nbrJeuneNonIvoirienEmploye = 0;
    let nbrJeuneNonIvoirienEmployeH = 0;
    let nbrJeuneNonIvoirienEmployeF = 0;

    // Employés de plus de 40 ans
    let nbrVieuxEmploye = 0;
    let nbrVieuxEmployeH = 0;
    let nbrVieuxEmployeF = 0;
    let nbrVieuxIvoirienEmploye = 0;
    let nbrVieuxIvoirienEmployeH = 0;
    let nbrVieuxIvoirienEmployeF = 0;
    let nbrVieuxNonIvoirienEmploye = 0;
    let nbrVieuxNonIvoirienEmployeH = 0;
    let nbrVieuxNonIvoirienEmployeF = 0;

    // ***************** EMPLOYES *****************
    let nbrEmplois = 0;
    let nbrEmploisH = 0;
    let nbrEmploisF = 0;
    let nbrEmplois_Direct = 0;
    let nbrEmplois_Indirect = 0;

    // Jeunes Emplois (17-40 ans)
    let nbrJeuneEmplois = 0;
    let nbrJeuneEmploisH = 0;
    let nbrJeuneEmploisF = 0;
    let nbrJeuneIvoirienEmplois = 0;
    let nbrJeuneIvoirienEmploisH = 0;
    let nbrJeuneIvoirienEmploisF = 0;
    let nbrJeuneNonIvoirienEmplois = 0;
    let nbrJeuneNonIvoirienEmploisH = 0;
    let nbrJeuneNonIvoirienEmploisF = 0;

    // Emplois de plus de 40 ans
    let nbrVieuxEmplois = 0;
    let nbrVieuxEmploisH = 0;
    let nbrVieuxEmploisF = 0;
    let nbrVieuxIvoirienEmplois = 0;
    let nbrVieuxIvoirienEmploisH = 0;
    let nbrVieuxIvoirienEmploisF = 0;
    let nbrVieuxNonIvoirienEmplois = 0;
    let nbrVieuxNonIvoirienEmploisH = 0;
    let nbrVieuxNonIvoirienEmploisF = 0;
    
    let arrayNationaux = [];
    let arrayNonNationaux = [];
    let arrayNationauxFeminin = [];
    let arrayNationauxMasculin = [];
    let arrayNonNationauxMasculin = [];
    let arrayNonNationauxFeminin = [];
    let arrayFeminin = [];
    let arrayMasculin = [];
    let arrayEmploisD = [];
    let arrayEmploisI = [];

    let _jeuneEmployes = 0;
    let _vieuxEmployes = 0;
    let _nbrJeuneEmployeH = 0;
    let _nbrVieuxEmployeH = 0;
    let _nbrJeuneEmployeF = 0;
    let _nbrVieuxEmployeF = 0;
    let _nbrJeuneIvoirienEmploye = 0;
    let _nbrVieuxIvoirienEmploye = 0;
    let _nbrJeuneIvoirienEmployeH = 0;
    let _nbrVieuxIvoirienEmployeH = 0;
    let _nbrJeuneIvoirienEmployeF = 0;
    let _nbrVieuxIvoirienEmployeF = 0;
    let _nbrJeuneNonIvoirienEmploye = 0;
    let _nbrVieuxNonIvoirienEmploye = 0;
    let _nbrJeuneNonIvoirienEmployeH = 0;
    let _nbrVieuxNonIvoirienEmployeH = 0;
    let _nbrJeuneNonIvoirienEmployeF = 0;
    let _nbrVieuxNonIvoirienEmployeF = 0;

    this.emplois.controls.forEach( item => {
      _jeuneEmployes += item.value.nombreJeune;
      _vieuxEmployes += item.value.nombreVieux;
    })
    arrayMasculin = this.emplois.controls.filter( item => { return item.value.genre === "MASCULIN" })
    arrayMasculin.forEach( item => {
      _nbrJeuneEmployeH += item.value.nombreJeune;
      _nbrVieuxEmployeH += item.value.nombreVieux;
    })
    arrayFeminin = this.emplois.controls.filter( item => { return item.value.genre === "FEMININ" })
    arrayFeminin.forEach( item => {
      _nbrJeuneEmployeF += item.value.nombreJeune;
      _nbrVieuxEmployeF += item.value.nombreVieux;
    })
    arrayNationaux = this.emplois.controls.filter( item => { return item.value.typeO === "NATIONAUX" })
    arrayNationaux.forEach( item => {
      _nbrJeuneIvoirienEmploye += item.value.nombreJeune;
      _nbrVieuxIvoirienEmploye += item.value.nombreVieux;
    })
    arrayNationauxMasculin = this.emplois.controls.filter( item => { return item.value.typeO === "NATIONAUX" && item.value.genre === "MASCULIN" })
    arrayNationauxMasculin.forEach( item => {
      _nbrJeuneIvoirienEmployeH += item.value.nombreJeune;
      _nbrVieuxIvoirienEmployeH += item.value.nombreVieux;
    })
    arrayNationauxFeminin = this.emplois.controls.filter( item => { return item.value.typeO === "NATIONAUX" && item.value.genre === "FEMININ" })
    arrayNationauxFeminin.forEach( item => {
      _nbrJeuneIvoirienEmployeF += item.value.nombreJeune;
      _nbrVieuxIvoirienEmployeF += item.value.nombreVieux;
    })
    arrayNonNationaux = this.emplois.controls.filter( item => { return item.value.typeO === "NON NATIONAUX" })
    arrayNationauxFeminin.forEach( item => {
      _nbrJeuneNonIvoirienEmploye += item.value.nombreJeune;
      _nbrVieuxNonIvoirienEmploye += item.value.nombreVieux;
    })
    arrayNonNationauxMasculin = this.emplois.controls.filter( item => { return item.value.typeO === "NON NATIONAUX" && item.value.genre === "MASCULIN" })
    arrayNonNationauxMasculin.forEach( item => {
      _nbrJeuneNonIvoirienEmployeH += item.value.nombreJeune;
      _nbrVieuxNonIvoirienEmployeH += item.value.nombreVieux;
    })
    arrayNonNationauxFeminin = this.emplois.controls.filter( item => { return item.value.typeO === "NON NATIONAUX" && item.value.genre === "FEMININ" })
    arrayNonNationauxFeminin.forEach( item => {
      _nbrJeuneNonIvoirienEmployeF += item.value.nombreJeune;
      _nbrVieuxNonIvoirienEmployeF += item.value.nombreVieux;
    })

    nbrJeuneEmploye = _jeuneEmployes
    nbrVieuxEmploye = _vieuxEmployes
    nbrJeuneEmployeH = _nbrJeuneEmployeH
    nbrVieuxEmployeH = _nbrVieuxEmployeH
    nbrJeuneEmployeF = _nbrJeuneEmployeF
    nbrVieuxEmployeF = _nbrVieuxEmployeF
    nbrJeuneIvoirienEmploye = _nbrJeuneIvoirienEmploye
    nbrVieuxIvoirienEmploye = _nbrVieuxIvoirienEmploye
    nbrJeuneIvoirienEmployeH = _nbrJeuneIvoirienEmployeH
    nbrVieuxIvoirienEmployeH = _nbrVieuxIvoirienEmployeH
    nbrJeuneIvoirienEmployeF = _nbrJeuneIvoirienEmployeF
    nbrVieuxIvoirienEmployeF = _nbrVieuxIvoirienEmployeF
    nbrJeuneNonIvoirienEmploye = _nbrJeuneNonIvoirienEmploye
    nbrVieuxNonIvoirienEmploye = _nbrVieuxNonIvoirienEmploye
    nbrJeuneNonIvoirienEmployeH = _nbrJeuneNonIvoirienEmployeH
    nbrVieuxNonIvoirienEmployeH = _nbrVieuxNonIvoirienEmployeH
    nbrJeuneNonIvoirienEmployeF = _nbrJeuneNonIvoirienEmployeF
    nbrVieuxNonIvoirienEmployeF = _nbrVieuxNonIvoirienEmployeF
    totalEmployeH = nbrJeuneEmployeH + nbrVieuxEmployeH + nbrJeuneIvoirienEmployeH + nbrVieuxIvoirienEmployeH + nbrJeuneNonIvoirienEmployeH + nbrVieuxNonIvoirienEmployeH
    totalEmployeF = nbrJeuneEmployeF + nbrVieuxEmployeF + nbrJeuneIvoirienEmployeF + nbrVieuxIvoirienEmployeF + nbrJeuneNonIvoirienEmployeF + nbrVieuxNonIvoirienEmployeF
    totalEmploye = totalEmployeH + totalEmployeF

    arrayEmploisD = this.emplois.controls.filter( item => { return item.value.typeE === "EMPLOIS DIRECT" })
    arrayEmploisI = this.emplois.controls.filter( item => { return item.value.typeE === "EMPLOIS INDIRECT" })
  }
  onConfirme() {
    Swal.fire({
      title: 'Confirmation',
      text: 'Voulez-vous vraiment valider l\'enregistrement ?',
      icon: 'warning',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: 'Confirmer', 
      confirmButtonColor: '#1bc943',
      didOpen: () => {
        const confirmBtn = Swal.getConfirmButton();
        if (confirmBtn) {
          confirmBtn.innerHTML = `<i class="ri-check-line mr-1"></i> Confirmer`;
        }
      }
    }).then((result) => {
      if (result.isConfirmed) {
        this.onSubmit();
      }
    });
  }
  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      const files = this.uploadService.getDataFolderUpload()
      const data = this.uploadService.onSaveFormData(form, files);
      this.impactService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('impact');
            this.modal.dismiss();
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'IMPACT_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'IMPACT_ADD', payload: res.data});
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }
  onClose(){
    this.form.reset()
    this.modal.close('ferme');
  }
  get f(): any { return this.form.controls; }
  get emplois() { return this.form.get('emplois') as FormArray; }

}
