import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Country } from '@core/models/extra/country';
import { Qualification } from '@core/models/tiers/instructions/qualification';
import { CountryService } from '@core/services/other/country.service';
// import { Globals } from '@core/theme/shared/utils/globals';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-qualifiaction',
  templateUrl: './qualifiaction.component.html',
  styleUrls: ['./qualifiaction.component.scss']
})
export class QualifiactionComponent implements OnInit {


  form: FormGroup;
  title: string = '';
  edit: boolean = false;
  submit: boolean = false;
  // required = Globals.required;
  qualificationS: Qualification
  country: Country
  paysSelected: any
  typeRow = [
    {value:'NON', label:'Non'},
    {value:'OUI', label:'Oui'},
  ]

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private countryService: CountryService
  ) {
    this.newForm()
    this.title = 'Ajouter une nouvelle qualification';
  }

  ngOnInit(): void {
    this.editForm()
  }

  newForm(){
    this.form = this.formBuild.group({
      id: [null],
      uuid: [null],
      libelle: [null, [Validators.required]],
      date: [null, [Validators.required]],
      nom: [null, [Validators.required]],
      pays: [null, [Validators.required]],
      annee: [null, [Validators.required]],
      adressOff: [null, [Validators.required]],
      nomRepresentant: [null, [Validators.required]],
      adressRepresentant: [null, [Validators.required]],
      telephoneRepresentant: [null, [Validators.required]],
      AdressElectronique: [null, [Validators.required]],
      groupe: ['NON', [Validators.required]]
    })
  }
  editForm(){}

  onClose() {
    this.form.reset()
    this.modal.close('ferme');
  }

  onSubmit(){}

  setPaysUuid(uuid) {
    // if (uuid) {
    //   this.f.pays.setValue(uuid);
    //   this.countryService.getSingle(uuid).subscribe(res => { this.country = res; }, error => { })
    // } else {
    //   this.f.pays.setValue(null);
    // }
  }

  get f() {
    return this.form.controls;
  }

}
