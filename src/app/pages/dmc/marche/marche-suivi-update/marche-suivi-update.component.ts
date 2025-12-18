import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MarcheService } from '@core/services/dmc/marche.service';
import { OptionMarcheService } from '@core/services/dmc/option-marche.service';
import { OptionPlanningMarcheService } from '@core/services/dmc/option-planning-marche.service';
import { PlanningMarcheService } from '@core/services/dmc/planning-marche.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
// import { DateHelperService } from '@core/services/extra/date-helper.service';
import { environment } from '@env/environment';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-marche-suivi-update',
  templateUrl: './marche-suivi-update.component.html',
  styleUrls: ['./marche-suivi-update.component.scss']
})
export class MarcheSuiviUpdateComponent implements OnInit {


  title = '';
  option: any;
  planning: any;
  form: FormGroup
  submit: Boolean = false
  edit: Boolean = false
  selectedFile: any
  public filesList = []
  file: any
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;
  publicUrl = environment.publicUrl

  marche: any;

  constructor(
    public modal: NgbActiveModal,
    // private optionPlanningMarcheService: OptionPlanningMarcheService,
    private planningMarcheService: PlanningMarcheService,
    private toastr: ToastrService,
    private formBuild: FormBuilder,
    private uploadService: FolderUploadService,
    private emitter: EmitterService,
    private marcheService: MarcheService,
    private optionMarcheService: OptionMarcheService
  ) {
    this.edit = true
    // this.option = optionPlanningMarcheService.getOptionPlanningMarche();
    // this.planning = planningMarcheService.getPlanningMarche();
    this.marche = marcheService.getMarche();
    // this.option = optionMarcheService.getOption();
    this.option = optionMarcheService.getOption();
    this.title = "Planning marché : " + this.option.libelle
    this.newForm();
  }

  ngOnInit() {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      id: [null],
      uuid: [null],
      libelle: [null, [Validators.required]],
      etat: [null, [Validators.required]],
      deadline: [null, Validators.required],
      dateRealisation: [null, Validators.required],
      // planning: [this.planning.uuid, Validators.required]
      marche: [this.marche.uuid, Validators.required]
    })
  }

  editForm() {
    if (this.edit) {
      // const data = {...this.optionPlanningMarcheService.getOptionPlanningMarche()};
      const data = {...this.optionMarcheService.getOption()};
      console.log(data)
      // data.deadline = data.dateP ? DateHelperService.getFormatFrenchDateTime(data.dateP) : null;
      // data.dateRealisation = data.dateR ? DateHelperService.getFormatFrenchDateTime(data.dateR) : null;
      this.form.patchValue(data);
      this.filesContent = this.uploadService.onLoadFiles(data.folder)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
    }
  }

  onClose() {
    this.modal.close();
  }

  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.getRawValue();
      const files = this.uploadService.getDataFolderUpload()
      const data = this.uploadService.onSaveFormData(form, files);
      console.log(data)
      this.optionMarcheService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.uploadService.setDataForFolderUpload(null);
            this.uploadService.setDataForFileUpload(null);
            this.modal.close('OPTION_PLANNING_MARCHE_ADD');
            if (this.edit) {
              this.emitter.emit({ action: 'OPTION_PLANNING_MARCHE_UPDATED', payload: res.data });
            } else {
              this.emitter.emit({ action: 'OPTION_PLANNING_MARCHE_ADD', payload: res.data });
            }
          }
          this.emitter.stopLoading();
        },
        error => { }
      );
    } else { return; }
  }

  get f() { return this.form.controls; }
}
