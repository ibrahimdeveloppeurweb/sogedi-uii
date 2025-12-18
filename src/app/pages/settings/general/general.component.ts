import { Component, OnInit } from '@angular/core';
import { Country } from '@core/models/extra/country';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EmitterService } from '@core/services/extra/emitter.service';
import { CountryService } from '@core/services/other/country.service';
import { ParametreGeneral } from '@core/models/setting/parametre-general';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { ParametreGeneralService } from '@core/services/setting/parametre-general.service';
import { GlobalComponent } from 'src/app/global-component';
import { environment } from '@env/environment';

@Component({
  selector: 'app-general',
  templateUrl: './general.component.html',
  styleUrl: './general.component.scss'
})
export class GeneralComponent implements OnInit{

file: any;
country: Country;
filesContent: any;
fileContent: any;
inFile: any[] = [];
files: any[] = [];
inFiles: any[] = [];
form: FormGroup;
countrySelected: any;
edit: boolean = false;
submit: boolean = false;
visible: boolean = false;
parametre: ParametreGeneral;
title: string = "PARAMETRES";
publicUrl = environment.publicUrl;
theming = GlobalComponent.theming

  constructor(
    private fb: FormBuilder,
    private emitter: EmitterService,
    public countryService: CountryService,
    public uploadService: FolderUploadService,
    private parametreService: ParametreGeneralService,
  ) {
    this.newForm();
    this.getParametre();

  }
  ngOnInit(): void {
  }

newForm() {
    this.form = this.fb.group({
      uuid: [null],
      id: [null],
      entreprise: [null],
      photoUuid: [null],
      etat: ['DESACTIVE'],
      dg: [null],
      nrc: [null],
      ncc: [null],
      fax: [null],
      email: [null],
      entete: [null],
      sender: [null],
      contact: [null],
      adresse: [null],
      commune: [null],
      capital: [null],
      siege: [null],
      piedPage: [null],
      files: this.fb.array([]),
    });
  }
  editForm(res) {
    const data = {...res};
    this.form.patchValue({...data})
    this.fileContent = this.uploadService.onLoadFile(data.file)
    this.file = this.fileContent.file;
    this.inFile = this.fileContent.inFile;
  }

  onEdit(edit){
    this.edit = edit
    this.title = edit ? "MODIFICATION DES PARAMETRES" : "PARAMETRE DE L'AGENCE"
    if(!this.edit){
      this.editForm(this.parametre)
    }
  }

  
  getParametre():void{
    this.parametreService.getList().subscribe({
      next: (res) => {
        if (res) {
          this.visible = true;
          this.parametre = res;
          this.editForm(res);
        } else {
          this.visible = true;
        }
      },
      error: () => {
        this.visible = true;
      }
    });
  }
  setCountryUuid(uuid) {
    this.f['country'].setValue(uuid);
    this.loadCountry(uuid)
  }
  loadCountry(uuid){
    if(uuid) {
      this.countryService.show(uuid).subscribe(res => {
        this.country = res
        this.f['ville'].setValue(res.capital)
      }, error => {})
    }
  }
  loadfile(data) {
    if(data && data !== null){
      const file = data.todo.file
      this.file.push(
        this.fb.group({
          uniqId: [data.todo.uniqId, [Validators.required]],
          fileName: [file.name, [Validators.required]],
          fileSize: [file.size, [Validators.required]],
          fileType: [file.type, [Validators.required]],
          loaded: [data.todo.loaded, [Validators.required]],
          chunk: [data.chunk, [Validators.required]],
        })
      );
    }
  }
  setParam(property, value): void {
    if (value) {
      if (this.form.value.hasOwnProperty(property)) {
        Object.assign(this.form.value, {[property]: value});
      }
      if (this.form.controls.hasOwnProperty(property)) {
        this.form.controls[property].setValue(value);
      }
    }
  }
  save() {
  }
  

  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      const files = this.uploadService.getDataFolderUpload()
      const file = this.uploadService.getDataFileUpload()
      const data = this.uploadService.onSaveFormData(form, files, file);
      this.parametreService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.uploadService.setDataForFolderUpload(null);
            this.uploadService.setDataForFileUpload(null);
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'PARAMETRE_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'PARAMETRE_ADD', payload: res.data});
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }

  get f() { return this.form.controls }

  
}
