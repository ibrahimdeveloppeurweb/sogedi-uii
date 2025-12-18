import Swal from 'sweetalert2';
import { Component, Input, OnInit } from '@angular/core';
import { Direction } from '@core/models/setting/direction';
import { GlobalComponent } from 'src/app/global-component';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { AgentService } from '@core/services/rh/agent.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { DirectionService } from '@core/services/setting/direction.service';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-direction-add',
  templateUrl: './direction-add.component.html',
  styleUrl: './direction-add.component.scss'
})
export class DirectionAddComponent implements OnInit{

  @Input() modalRefData: any;
  @Input() edit: boolean = false;

  chefSelected: any;
  groupeSelected: any;
  adjointSelected: any;
  assistantSelected: any;


  direction!: Direction;
  form!: UntypedFormGroup;
  loading: boolean = false;
  submitted: boolean = false;
  title: string = "Ajouter une direction";
  validation = GlobalComponent.validation;
  
  constructor(
    private emitter: EmitterService,
    private agentService: AgentService,
    public activeModal: NgbActiveModal,
    private formBuilder: UntypedFormBuilder,
    private directionService: DirectionService
  ) {
    
  }
  ngOnInit(): void {
      this.initForm();      
      this.edit = this.modalRefData?.edit;
      this.direction = this.modalRefData?.direction;
    if (this.edit && this.direction && this.direction.uuid) {
      this.title = `Modifier la direction: ${this.direction.libelle}`;
      this.editForm();
      } else {
      this.title = "Ajouter une nouvelle direction";
    }
    
  }
  
    initForm(): void {
      this.form = this.formBuilder.group({
        uuid: [null],
        id: [null],
        libelle: [null, [Validators.required]],
        sigle: [null, [Validators.required]],
        groupe: [null, [Validators.required]],
        chef: [null],
        adjoint: [null],
        assistant: [null],
      });
    }
    editForm(): void{
      if(this.edit){
        this.directionService.show(this.direction.uuid).subscribe((res:any)=> {
          const data = res.data
          this.groupeSelected = data.groupe;
          this.chefSelected = data.chef;
          this.adjointSelected = data.adjoint;
          this.assistantSelected = data.assistant;
          this.form.patchValue(data)
          this.f['chef'].setValue(data.chef.uuid)
          this.f['adjoint'].setValue(data.adjoint.uuid)
          this.f['groupe'].setValue(data.groupe.uuid)
          this.f['assistant'].setValue(data.assistant.uuid)  
        })
      }
    }
    setGroupeUuid(uuid) {
      if (uuid) {
        this.f['groupe'].setValue(uuid);
      }else{
        this.f['groupe'].setValue(null);
      }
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
            if (res.direction && this.direction && res.direction.id !== this.direction.id) {
              var poste = type === 'CHEF' ? "chef" : "adjoint"
              Swal.fire({
                title: "Attention l'agent sélectionné comme "+ poste +" n'est pas lié à cette direction, donc pourrait ne pas recevoir des informations sur la direction.",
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
  
        const submittion = this.directionService.add(form).subscribe(
          res => {
            if (res.status === 'success') {
              this.loading = false;
              this.activeModal.close('Success');
              if (this.form.value.uuid) {
                this.emitter.emit({action: 'DIRECTION_UPDATED', payload: res.data});
              } else {
                this.emitter.emit({action: 'DIRECTION_ADD', payload: res.data});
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
