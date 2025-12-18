import { Taxe } from '@core/models/tiers/taxe';
import { Component, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
// import { Globals } from '@core/theme/shared/utils/globals';
import { TaxeService } from '@core/services/tiers/taxe.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EmitterService } from '@core/services/extra/emitter.service';
import { CategorieService } from '@core/services/parc-auto/categorie.service';
import { SousClasseService } from '@core/services/ressource/sous-classe.service';

@Component({
  selector: 'app-type-taxe-add',
  templateUrl: './type-taxe-add.component.html',
  styleUrls: ['./type-taxe-add.component.scss']
})
export class TypeTaxeAddComponent implements OnInit {

  title: string = '';
  taxe: Taxe;
  form: FormGroup;
  edit: boolean = false;
  submit: boolean = false;
  // required = Globals.required;
  selectedComptableVente: any
  selectedComptableAchat: any

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private taxeService: TaxeService,
    private sousClasseService: SousClasseService
  ) {
    this.newForm();
    this.title = (this.edit)?'Modifier la taxe':'Enregistrer une taxe';
  }

  ngOnInit(): void {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      libelle: [null, [Validators.required]],
      valeur: [null, [Validators.required]],
      codeTaux: [null, [Validators.required]],
      comptableAchat: [null],
      comptableVente: [null],
      description: [null],
    });
  }

  editForm() {
    if (this.edit) {
      const data = { ...this.taxeService.getTaxe() };
      this.form.patchValue(data);
    }
  }

  setComptableVenteUuid(uuid: any){
    if(uuid){
      // this.sousClasseService.getSingle(uuid).subscribe(res => {
      //   this.f.comptableVente.setValue(res.data.title)
      // })
    }
  }

  setComptableAchatUuid(uuid: any){
    if(uuid){
      // this.sousClasseService.getSingle(uuid).subscribe(res => {
      //   this.f.comptableAchat.setValue(res.data.title)
      // })
    }
  }

  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const data = this.form.value;
      this.taxeService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            this.modal.dismiss();
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'TYPE_TAXE_UPDATED', payload: res.data });
            } else {
              this.emitter.emit({ action: 'TYPE_TAXE_ADD', payload: res.data });
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }

  onClose() {
    this.form.reset()
    this.modal.close('ferme');
  }

  get f() { return this.form.controls; }

}
