
import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NoteFrais } from '@core/models/rh/note-frais';
import { Globals } from '@core/helpers/globals';
import { EmitterService } from '@core/services/extra/emitter.service';
import { MissionService } from '@core/services/rh/mission.service';
import { NoteFraisService } from '@core/services/rh/note-frais.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';

@Component({
  selector: 'app-note-frais-options',
  templateUrl: './note-frais-options.component.html',
  styleUrl: './note-frais-options.component.scss'
})
export class NoteFraisOptionsComponent implements OnInit {
  form: FormGroup;
  noteFrais: NoteFrais;
  participants = [];
  userSession = Globals.user;
  required = Globals.required;
  loading:  boolean = false;

  edit: boolean = false;
  submit: boolean = false;
  title: string = '';
  totalSupplementaire: number = 0;

  constructor(
    public modal: NgbActiveModal,
    private modalService: NgbModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private missionService: MissionService,
    private noteFraisService: NoteFraisService,
    private uploadService: FolderUploadService,
  ) {
    this.edit = this.noteFraisService.edit;
    this.noteFrais = this.noteFraisService.getNoteFrais();
    this.title = (!this.edit) ? "Ajouter des options supplémentaire a la note de frais" : "Modifier les options supplémentaire";
    this.missionService.show(this.noteFrais.mission.uuid).subscribe(res => {
      if(res){
        this.participants = res.participants
      }
    })
    this.newForm();
  }

  ngOnInit() {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      id: [null],
      uuid: [null],
      montant: [0],
      note: [this.noteFrais.uuid, [Validators.required]],
      options: this.formBuild.array([]),
    });
  }

  editForm() {
    if (this.edit) {
      const data = {...this.noteFraisService.getNoteFrais()};
      const array = this.noteFrais.options;
      if(array && array.length > 0) {
        array.forEach((opt) => {
          this.options.push(
            this.formBuild.group({
              uuid: [opt.uuid],
              id: [opt.id],
              participant: [opt.prime.participant.uuid, [Validators.required]],
              libelle: [opt.libelle, [Validators.required]],
              qte: [opt.qte, [Validators.required]],
              prix: [opt.prix, [Validators.required]],
              total: [opt.total]
            })
          )
        })
      }
    }
  }
  onAdd() {
    this.options.push(
      this.formBuild.group({
        uuid: [null],
        id: [null],
        libelle: [null, [Validators.required]],
        participant: [null, [Validators.required]],
        qte: [0, [Validators.required]],
        prix: [0, [Validators.required]],
        total: [null],
      })
    );
  }
  onDelete(i) {
    this.options.removeAt(i)
  }
  onCalculSupplementaire() {
    let total = 0;
    let montant = 0;
    this.options.controls.forEach(item => {
      montant = item.value.qte * item.value.prix;
      item.get('total').setValue(montant)
      total += item.value.total
    })
    this.f['montant'].setValue(total)
    this.totalSupplementaire = total
  }
  onClose() {
    this.form.reset();
    this.modal.close('ferme');
  }
  reset() { this.form.reset();  }

  onConfirm() {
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
          } else if (result.dismiss === Swal.DismissReason.cancel) { }
        });
  }

  onSubmit() {
    if (this.form.valid) {
      const form = this.form.getRawValue();
      const data = this.uploadService.onSaveFormData(form);
      this.noteFraisService.addSupplementaire(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.uploadService.setDataForFolderUpload(null);
            this.uploadService.setDataForFileUpload(null);
            this.modal.close('option');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'OTPION_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'OTPION_ADD', payload: res.data});
            }
          }
          this.emitter.stopLoading();
        },
        error => { }
      );
    } else {
      return;
    }
  }
  modale(component, type, size, center, backdrop, style?) {
    this.modalService.open(
      component, {
        windowClass: style,
        ariaLabelledBy: type,
        size: size,
        centered: center,
        backdrop: backdrop
      }
    ).result.then((result: any) => {}, (reason) => {});
  }
  get f() {return this.form.controls;}
  get options() { return this.form.get('options') as FormArray; }
}

