import { Location } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { AbstractControl, FormArray, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';

import Swal from 'sweetalert2';
import { Subscription } from 'rxjs';
import { Pnd } from '@core/models/projet/pnd';
import { Agent } from '@core/models/rh/agent';
import { Programme } from '@core/models/projet/programme';
import { GlobalComponent } from 'src/app/global-component';
import { AgentService } from '@core/services/rh/agent.service';
import { PndService } from '@core/services/projet/pnd.service';
import { GroupeProjet } from '@core/models/projet/groupe-projet';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { ProgrammeService } from '@core/services/projet/programme.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { GroupeProjetService } from '@core/services/projet/groupe-projet.service';
import { MaitreOeuvreService } from '@core/services/sap-mod/maitre-oeuvre.service';
import { MaitreOeuvre } from '@core/models/sap-mod/maitre-oeuvre';
import { SapModService } from '@core/services/sap-mod/sap-mod.service';
import { SapMod } from '@core/models/sap-mod/sap-mod';
import { MinistereService } from '@core/services/sap-mod/ministere.service';
import { GroupeService } from '@core/services/setting/groupe.service';

@Component({
  selector: 'app-groupe-projet-add',
  templateUrl: './groupe-projet-add.component.html',
  styleUrl: './groupe-projet-add.component.scss'
})
export class GroupeProjetAddComponent implements OnInit, OnDestroy {
  dateD: any;
  dateF: any;
  agent: Agent;
  chefProjet: Agent;
  routeIdParam: string;
  assistantChefProjet: Agent;
  groupeProjet!: GroupeProjet;
  edit: boolean = false;
  form!: UntypedFormGroup;
  loading: boolean = false;
  submitted: boolean = false;
  isLoading: boolean = false;
  toast = GlobalComponent.Toast;
  unsubscribe: Subscription[] = [];
  theming = GlobalComponent.theming;
  validation = GlobalComponent.validation;
  flatpickr= GlobalComponent.flatpickrOptions;
  title: string = "Ajouter un groupe de projet";
  agents: Agent[] = [];
  boolResponse: any[] = [
    { label: "OUI", value: "OUI" },
    { label: "NON", value: "NON" }
  ];
  file: any[] = [];
  files: any[] = [];
  inFile: any[] = [];
  inFiles: any[] = [];
  fileContent: any;
  filesContent: any;

  programme: Programme;
  programmeSelected: any;
  pndSelected: any;
  pnd: Pnd;
  maitreOuvrageSelected: any;
  groupeSelected: any;
  programmes: Programme[];
  pnds: Pnd[];
  ministeres: any[];
  groupes: any[];

  constructor(
    private location: Location,
    private route: ActivatedRoute,
    private pndService: PndService,
    private emitter: EmitterService,
    private agentService: AgentService,
    private formBuilder: UntypedFormBuilder,
    private uploadService: FolderUploadService,
    private programmeService: ProgrammeService,
    private dateHelperService: DateHelperService,
    private groupeProjetService: GroupeProjetService,
    private ministereService: MinistereService,
    private groupeService: GroupeService,
  ) {
    this.initForm();
    this.routeIdParam = this.route.snapshot.params['id'];
     this.programmeService.index().subscribe(res => {
        this.programmes = res;
        this.programmeSelected = this.programme;
      }, error => {});
      this.pndService.index().subscribe(res => {
        this.pnds = res
      }, error => {});
       this.ministereService.index().subscribe(res => {
        this.ministeres = res
      }, error => {});

      this.groupeService.index().subscribe(res => {
        this.groupes = res
      }, error => {});
      
  }

  ngOnInit(): void {
    this.getAgents();
    this.editForm();
  }

  goBack() {
    this.location.back();
  }

  getAgents() {
    this.agents = [];
    this.agentService.index().subscribe((res) => {if(res) {this.agents = res}});
  }
  
  /**
   * Form Validation
   */
  initForm(): void {
    this.form = this.formBuilder.group({
      uuid: [null],
      id: [null],
      libelle: [null, [Validators.required]],
      programme: [null, [Validators.required]],
      liaisonPnd: ["OUI", [Validators.required]],
      pnd: [null],
      cout: [null, [Validators.required]],
      maitreO: [null, [Validators.required]],
      dateD: [null, [Validators.required]],
      dateF: [null, [Validators.required]],
      groupe: [null, [Validators.required]],
      membres: this.formBuilder.array([
        this.formBuilder.group({
          uuid: [null],
          membre: [null],
          agent: [null],
          contact: [null],
          fonctionName: [null],
          membreSelectedEdit: false,
          title: [null],
          details: [null],
        })
      ]),
    });
  }

  editForm() {
    if(this.routeIdParam && this.routeIdParam !== null) {
      this.membres.clear();
      this.isLoading = true;
      this.groupeProjetService.show(this.routeIdParam).subscribe((res:any) => {
        if(res) {
          this.edit = true;
          this.groupeProjet = res;

          this.programmeSelected = {
            title: this.groupeProjet.programme ? this.groupeProjet.programme.libelle : null,
            detail: this.groupeProjet.programme ? this.groupeProjet.programme.libelle : null,
          }
          this.pndSelected = this.groupeProjet.pnd;
          this.maitreOuvrageSelected = this.groupeProjet.maitreO
          this.groupeSelected = {
            title: this.groupeProjet.groupe ? this.groupeProjet.groupe.libelle : null,
            detail: this.groupeProjet.groupe ? this.groupeProjet.groupe.libelle : null,
          }
          
          res.dateD = DateHelperService.fromJsonDate(res.dateD);
          res.dateF = DateHelperService.fromJsonDate(res.dateF);

          this.form.patchValue(this.groupeProjet);
          this.f['pnd'].setValue(this.groupeProjet?.pnd ? this.groupeProjet?.pnd?.uuid : null);
          this.f['groupe'].setValue(this.groupeProjet?.groupe ? this.groupeProjet?.groupe?.uuid : null);
          this.f['maitreO'].setValue(this.groupeProjet?.maitreO ? this.groupeProjet?.maitreO?.uuid : null);
          this.f['programme'].setValue(this.groupeProjet?.programme ? this.groupeProjet?.programme?.uuid : null);

          this.fileContent = this.uploadService.onLoadFile(this.groupeProjet?.file);
          this.file = this.fileContent.file;
          this.inFile = this.fileContent.inFile;
          this.filesContent = this.uploadService.onLoadFiles(this.groupeProjet?.folder);
          this.files = this.filesContent.files;
          this.inFiles = this.filesContent.inFiles;

          if(this.groupeProjet?.membres){
            this.groupeProjet?.membres.forEach((item) => {
              this.membres.push(
                this.formBuilder.group({
                  uuid: [item?.uuid],
                  id: [item?.id],
                  membre: [item?.agent?.nom],
                  agent: [item?.agent?.uuid],
                  contact: [item?.agent?.contact],
                  fonctionName: [item?.agent?.contrat?.fonction?.libelle],
                  fonction: [item?.agent?.contrat?.fonction?.libelle],
                  membreSelectedEdit: true,
                  title: [item?.agent?.title],
                  details: [item?.agent?.detail],
                })
              );
            });
          }

          this.isLoading = false;
          this.title = `Modification du groupe de projet: ${this.groupeProjet.libelle}`
        }
      }, (error) => {
        console.error(error);
        this.isLoading = false;
      }, () => {
        this.isLoading = false;
      })
    }
  }
  setProgrammeUuid(uuid) {
    if(uuid) {
      this.f['programme'].setValue(uuid);
      this.loadProgramme(uuid)
    }else {
      this.f['programme'].setValue(null)
    }
  }
  loadProgramme(uuid){
    if(uuid) {
      this.programmeService.show(uuid).subscribe(res => {
        this.programme = res;
        this.programmeSelected = this.programme;
      }, error => {})
    }
  }
  setPndUuid(uuid) {
    if(uuid) {
      this.f['pnd'].setValue(uuid);
      this.loadPnd(uuid)
    }else {
      this.f['pnd'].setValue(null)
    }
  }
  loadPnd(uuid){
    if(uuid) {
      this.pndService.show(uuid).subscribe(res => {
        this.pnd = res
      }, error => {})
    }
  }
  setMaitreOuvrageUuid(uuid) {
    if (uuid) {
      this.f['maitreO'].setValue(uuid)
    } else {
      this.f['maitreO'].setValue(null);
    }
  }
  setGroupeUuid(uuid) {
    if(uuid) {
      this.f['groupe'].setValue(uuid);
    }else {
      this.f['groupe'].setValue(null)
    }
  }

  onSelectIsPnd($event) {
    const value = $event.target.value;
    if(value === 'OUI') {
      this.f['pnd']?.reset()
    }
  }

  onSelectDate(): void {
    // const startControl = this.form.get('dateD');
    // const endControl = this.form.get('dateF');

    // const compareDate = DateHelperService.compareFlatpickrDate(startControl.value, endControl.value);
    // if(compareDate) {
    //   this.toast.fire({icon: 'warning', title: "" ,text: 'La date de début ne peut être supérieur à la date de fin !', timer: 5000 });
    //   endControl.reset()
    // }
  }

  addMembres() {
    return this.membres.push(
      this.formBuilder.group({
        uuid: [null],
        menbre: [null],
        agent: [null, [Validators.required]],
        contact: [null],
        fonctionName: [null],
        membreSelectedEdit: false,
      })
    );
  }

  onDeleteMenbre(i) {
    this.membres.removeAt(i)
  }

  onSelectAgent(agentUuid: string, ligne: AbstractControl): void {
    const isDuplicate = this.membres.controls.some(ctrl => 
      ctrl !== ligne && ctrl.get('agent')?.value === agentUuid
    );

    if (isDuplicate) {
      this.toast.fire({
        icon: 'error',
        title: 'Doublon détecté',
        text: 'Cet agent est déjà sélectionné.',
        timer: 4000
      });
      // Réinitialise le champ agent de la ligne concernée
      ligne.get('agent')?.setValue(null);
      ligne.get('fonctionName')?.setValue(null);
      ligne.get('contact')?.setValue(null);
      return;
    }

    // Si pas de doublon, on continue normalement
    this.agentService.show(agentUuid).subscribe((res: any) => {
      if (res) {
        if (res.contrat) {
          ligne.get('fonctionName')?.setValue(res.contrat.fonction.libelle);
          ligne.get('contact')?.setValue(res.contact);
          this.agent = res;
        } else {
          ligne.get('fonctionName')?.setValue(null);
          ligne.get('contact')?.setValue(null);
          this.toast.fire({
            icon: 'warning',
            title: 'Attention',
            text: 'Cet agent n\'a pas de contrat valide !',
            timer: 5000
          });
        }
      }
    });
  }

  isAgentAlreadySelected(uuid: string): boolean {
    return this.membres.controls.some(ctrl => ctrl.get('agent')?.value === uuid);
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
      const file = this.uploadService.getDataFileUpload()
      const files = this.uploadService.getDataFolderUpload()
      const data = this.uploadService.onSaveFormData(form, files, file);

      const submittion = this.groupeProjetService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.loading = false;
            this.goBack();
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'GROUPE_PROJET_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'GROUPE_PROJET_ADD', payload: res.data});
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

  get f() {return this.form.controls;}
  get membres() { return this.form.get('membres') as FormArray; }

  ngOnDestroy(): void {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
  }

}
