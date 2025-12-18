import Swal from 'sweetalert2';
import { DIRECTION } from '@core/helpers/functions';
import { Component, Input, OnInit } from '@angular/core';
import { Direction } from '@core/models/setting/direction';
import { GlobalComponent } from 'src/app/global-component';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Departement } from '@core/models/setting/departement';
import { AgentService } from '@core/services/rh/agent.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { DirectionService } from '@core/services/setting/direction.service';
import { DepartementService } from '@core/services/setting/departement.service';

@Component({
  selector: 'app-departement-add',
  templateUrl: './departement-add.component.html',
  styleUrl: './departement-add.component.scss'
})
export class DepartementAddComponent implements OnInit {

  @Input() modalRefData: any;
  @Input() edit: boolean = false;
  directionRow = DIRECTION

  chefSelected: any;
  groupeSelected: any;
  adjointSelected: any;
  direction!: Direction;
  directionSelected: any;
  assistantSelected: any;
  submit: boolean = false;
  form!: UntypedFormGroup;
  loading: boolean = false;
  departement: Departement;
  submitted: boolean = false;
  directions: Direction[] = [];
  validation = GlobalComponent.validation;
  title: string = "Ajouter un département";


  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private agentService: AgentService,
    public activeModal: NgbActiveModal,
    private directionService: DirectionService,
    private departementService: DepartementService
  ) {
  }

  ngOnInit() {
    this.newForm();
    
    this.edit = this.modalRefData?.edit;
    this.departement= this.modalRefData?.departement;

    if(this.edit){
      this.title = this.departement ? `Modifier le département: ${this.departement.libelle}`: "Ajouter un nouveau département";
      this.editForm()
    }
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      libelle: [null, [Validators.required]],
      groupe: [null],
      direction: [null, [Validators.required]],
      chef: [null],
      adjoint: [null],
      mailinglist: [null],
      assistant: [null],
    });
  }

  editForm() {
    if (this.edit) {
        this.departementService.show(this.departement.uuid).subscribe((res:any)=> {
        const data = res.data
        this.directionSelected = data.direction;
        this.groupeSelected = data.direction.groupe;
        this.onLoadDirection(data.direction.groupe.uuid);
        this.chefSelected = data.chef;
        this.adjointSelected = data.adjoint;
        this.assistantSelected = data.assistant;
        this.form.patchValue(data);
        this.f['direction'].setValue(data.direction ? data.direction.uuid : null)
        this.f['chef'].setValue(data.chef ? data.chef.uuid : null)
        this.f['adjoint'].setValue(data.adjoint ? data.adjoint.uuid : null)
        this.f['assistant'].setValue(data.assistant ? data.assistant.uuid : null)
      })
    }
  }
  setGroupeUuid(uuid) {
    if (uuid) {
      this.f['groupe'].setValue(uuid);
      this.onLoadDirection(uuid)
    }else{
      this.f['groupe'].setValue(null);
    }
  }
  onLoadDirection(uuid){
    this.directionService.index(uuid).subscribe(res => {
      if(res){
        this.directions = res
      }
    })
  }
  setChefUuid(uuid) {
    if (uuid) {
      this.f['chef'].setValue(uuid);
      if(this.edit){
        this.loadAgent(uuid, 'CHEF')
      }
    }else{
      this.f['chef'].setValue(null);
    }
  }
  setAdjointUuid(uuid) {
    if (uuid) {
      this.f['adjoint'].setValue(uuid);
      if(this.edit){
        this.loadAgent(uuid, 'ADJOINT')
      }
    }else{
      this.f['adjoint'].setValue(null);
    }
  }
  setAssistantUuid(uuid) {
    if (uuid) {
      this.f['assistant'].setValue(uuid);
      if(this.edit){
        this.loadAgent(uuid, 'ASSISTANT')
      }
    }else{
      this.f['assistant'].setValue(null);
    }
  }
  loadAgent(uuid, type) {
    if (uuid) {
      this.agentService.show(uuid).subscribe((res: any) => {
        if (res) {
          if (res.departement && this.departement && res.departement.id !== this.departement.id) {
            var poste = type === 'CHEF' ? "chef" : type === 'ADJOINT' ? "adjoint" : "assistant"
            Swal.fire({
              title: "Attention l'agent sélectionné comme "+ poste +" n'est pas lié à ce département, donc pourrait ne pas recevoir des informations sur le département.",
              text: "Voulez-vous vraiment sélectionné cet agent.?",
              showCancelButton: true,
              confirmButtonText: '<i class="fas fa-check"></i> Oui',
              cancelButtonText: 'Non',
              confirmButtonColor: '#1bc943',
            }).then((result: any) => {
              if (result.dismiss === 'cancel') {
                if(type === 'CHEF'){
                  this.chefSelected = null
                  this.f['chef'].setValue(null)
                }else{
                  this.adjointSelected = null
                  this.f['adjoint'].setValue(null)
                }
              } else {
              }
            });
          }
        }
      });
    }
  }

  onConfirm() {
      this.submit = true;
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
  
        const submittion = this.departementService.add(form).subscribe(
          res => {
            if (res.status === 'success') {
              this.loading = false;
              this.activeModal.close('Success');
              if (this.form.value.uuid) {
                this.emitter.emit({action: 'DEPARTEMENT_UPDATED', payload: res.data});
              } else {
                this.emitter.emit({action: 'DEPARTEMENT_ADD', payload: res.data});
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
  
    close() {
      this.activeModal.close('Close');
    }
  
    ngOnDestroy(): void {
      // cleanup si besoin
    }
    get f() {
      return this.form.controls;
    }

}
