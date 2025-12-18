import Swal from 'sweetalert2';
import { Service } from '@core/models/setting/service';
import { Component, Input, OnInit} from '@angular/core';
import { GlobalComponent } from 'src/app/global-component';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Departement } from '@core/models/setting/departement';
import { AgentService } from '@core/services/rh/agent.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { ServiceService } from '@core/services/setting/service.service';
import { DepartementService } from '@core/services/setting/departement.service';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-service-add',
  templateUrl: './service-add.component.html',
  styleUrl: './service-add.component.scss'
})
export class ServiceAddComponent implements OnInit{

  @Input() modalRefData: any;
  @Input() edit: boolean = false;
  
    chefSelected: any;
    groupeSelected: any;
    adjointSelected: any;
    directionSelected: any;
    departementSelected: any;
  
    form!: UntypedFormGroup;
    submit: boolean = false;
    loading: boolean = false;
    disabled: boolean = false;
    submitted: boolean = false;
    
    title: string = '';
    service!: Service;
    departement: Departement;
    confirmed: Array<any> = [];
    departements: Departement[] = [];
    
    toast = GlobalComponent.Toast;
    validation = GlobalComponent.validation;

    constructor(
      public modal: NgbActiveModal,
      private emitter: EmitterService,
      private agentService: AgentService,
      private activeModal: NgbActiveModal,
      private formBuild: UntypedFormBuilder,
      private serviceService: ServiceService,
      private departementService: DepartementService
    ) {
      
    }

    ngOnInit() {
      this.newForm();
      this.edit = this.modalRefData?.edit;
      this.service = this.modalRefData?.service;

      if(this.edit){
        this.title = this.service ? `Modifier le service: ${this.service.libelle}`: "Ajouter un nouveau service";
        this.editForm()
      }
    }

    newForm() {
      this.form = this.formBuild.group({
        uuid: [null],
        id: [null],
        libelle: [null, [Validators.required]],
        departement: [null, [Validators.required]],
        chef: [null],
        groupe: [null],
        adjoint: [null],
      });
    }
    editForm() {
      if (this.edit) {
        this.serviceService.show(this.service.uuid).subscribe((res:any) =>{
          const data = res.data;
          this.form.patchValue(data);
          this.departementSelected = data.departement;
          this.directionSelected = data.departement;
          this.groupeSelected = data.departement.direction.groupe;
          this.onLoadDepartement(data.departement.direction.groupe.uuid)
          this.chefSelected = data.chef;
          this.adjointSelected = data.adjoint;
          this.f['departement'].setValue(data.departement ? data.departement.uuid : null)
          this.f['groupe'].setValue(data.departement && data.departement.direction && data.departement.direction.groupe ? data.departement.direction.groupe.uuid : null)
          this.f['chef'].setValue(data.chef ? data.chef.uuid : null)
          this.f['adjoint'].setValue(data.adjoint ? data.adjoint.uuid : null)
        })
      }
    }
    setGroupeUuid(uuid) {
      if (uuid) {
        this.f['groupe'].setValue(uuid);
        this.onLoadDepartement(uuid)
      }else{
        this.f['groupe'].setValue(null);
      }
    }
    onLoadDepartement(uuid){
      this.departementService.index(uuid, null).subscribe(res => {
        if(res){
          this.departements = res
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
    loadAgent(uuid, type) {
      if (uuid) {
        this.agentService.show(uuid).subscribe((res: any) => {
          if (res && res.contrat && res.contrat.structure === 'this.service.id') {
            if (res.service && this.service && res.service.id !== this.service.id) {
              var poste = type === 'CHEF' ? "chef" : "adjoint"
              Swal.fire({
                title: "Attention l'agent sélectionné comme "+ poste +" n'est pas lié à ce service, donc pourrait ne pas recevoir des informations sur le service.",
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
    
          const submittion = this.serviceService.add(form).subscribe(
            res => {
              if (res.status === 'success') {
                this.loading = false;
                this.activeModal.close('Success');
                if (this.form.value.uuid) {
                  this.emitter.emit({action: 'SERVICE_UPDATED', payload: res.data});
                } else {
                  this.emitter.emit({action: 'SERVICE_ADD', payload: res.data});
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
