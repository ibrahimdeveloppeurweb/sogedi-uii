import {Component, Input, OnInit, ViewChild} from '@angular/core';
import {TokenStorageService} from "@services/extra/token-storage.service";
import {NgxPermissionsService} from "ngx-permissions";
import {DxSchedulerComponent as DxScheduler} from "devextreme-angular";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import Swal from "sweetalert2";
import {PlanningMarcheService} from "@services/dmc/planning-marche.service";
import {OptionPlanningMarcheService} from "@services/dmc/option-planning-marche.service";
import {FolderUploadService} from "@services/other/folder-upload.service";

@Component({
  selector: 'app-marche-planning',
  templateUrl: './marche-planning.component.html',
  styleUrls: ['./marche-planning.component.scss']
})
export class MarchePlanningComponent implements OnInit {

  @ViewChild(DxScheduler, { static: false }) scheduler: DxScheduler;

  @Input() currentView = 'timelineMonth';
  @Input() timeZone = 'Africa/Abidjan'
  @Input() adaptivityEnabled = true
  @Input() allowAdding: boolean = false;
  @Input() allowUpdating: boolean = false;
  @Input() allowDeleting: boolean = false;

  currentUser: any;
  isLoading: boolean = false;
  collapsed: boolean = true;

  form: FormGroup;

  @Input() marche: any = null;
  @Input() plannings: any[] = [];
  @Input() tasks: any[] = []

  selectedPlanningsForView: any[] = [];
  selectedPlanningForSaving: any = null;

  constructor(
      private formBuilder: FormBuilder,
      private tokenService: TokenStorageService,
      private permissionsService: NgxPermissionsService,
      private planningMarcheService: PlanningMarcheService,
      private optionPlanningMarcheService: OptionPlanningMarcheService,
      private uploadService: FolderUploadService,
  ) {
    const groupe = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(groupe);
    this.currentUser = this.tokenService.getDataToken();
    this.getPlannings()
    this.initForm();
  }

  ngOnInit() {}


  initForm() {
    this.form = this.formBuilder.group({
      uuid: [null],
      planning: [null, [Validators.required]],
      options: [null, [Validators.required]],
    });
  }

  getPlannings() {
    this.planningMarcheService.index(this.marche ? this.marche : null, true).subscribe((res: any) => {
      console.log(res);
      this.plannings = res;
    })
  }

  onSelectingPlannings(plannings) {
    const previouslySelectedUUIDs = this.selectedPlanningsForView || [];
    const newlySelected = plannings.filter(uuid => !previouslySelectedUUIDs.includes(uuid));
    const deselected = previouslySelectedUUIDs.filter(uuid => !plannings.includes(uuid));

    // ➕ Ajouter les options des nouveaux plannings sélectionnés
    newlySelected.forEach(uuid => {
      const planning = this.plannings.find(p => p.uuid === uuid);
      if (planning?.options) {
        this.tasks.push(...this.parseOptionsToTasks(planning.options));
      }
    });

    // ➖ Retirer les options des plannings désélectionnés
    deselected.forEach(uuid => {
      const planning = this.plannings.find(p => p.uuid === uuid);
      if (planning?.options) {
        planning.options.forEach(optionToRemove => {
          const index = this.tasks.findIndex(task => task.id === optionToRemove.uuid);
          if (index !== -1) {
            this.tasks.splice(index, 1);
          }
        });
      }
    });

    // Met à jour la liste actuelle des plannings sélectionnés
    this.selectedPlanningsForView = plannings;
  }

  parseOptionsToTasks(options) {
    return options.map((option) => ({
      id: option.uuid,
      uuid: option.uuid,
      text: option.libelle,
      startDate: option.startDate,
      endDate: option.endDate,
      finalDate: option.dateRealisation
    }));
  }

  onSelectingPlanning(planning) {
    console.log(planning);
    if (planning) {
      this.f['planning'].setValue(planning);
      this.f['uuid'].setValue(planning)
    } else {
      this.f['planning'].setValue(null);
      this.f['uuid'].setValue(null);
    }
  }

  onSave(): void {
    console.log(this.tasks);
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: "btn btn-warning ms-2",
        cancelButton: "btn btn-light",
      },
      buttonsStyling: false,
    });

    swalWithBootstrapButtons
        .fire({
          title: "Enregistrer les modifications",
          text: "Voulez-vous enregistrer ces modifcations dans le planning ?",
          icon: "question",
          showCancelButton: true,
          confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
          cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
          reverseButtons: true,
        })
        .then((result) => {
          if (result.isConfirmed) {
            console.log('here');
            this.f['options'].setValue(this.tasks);
            this.onSubmit();
          } else if (result.dismiss === Swal.DismissReason.cancel) {
            this.f['options'].setValue(null);
          }
        });
  }

  onSubmit() {
    console.log(this.form);
    this.isLoading = true;
    if (this.form.valid) {
      const form = this.form.getRawValue();
      console.log(form);
      const data = this.uploadService.onSaveFormData(form);
      this.planningMarcheService.update(data).subscribe((res: any) => {
        console.log(res);
        if (res) {
          this.getPlannings();
        }
      })
    } else {
      return;
    }
  }

  get f() { return this.form.controls; }
}
