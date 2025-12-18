


import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NoteFrais } from '@core/models/rh/note-frais';
import { Globals } from '@core/helpers/globals';
import { EmitterService } from '@core/services/extra/emitter.service';
import { NoteFraisService } from '@core/services/rh/note-frais.service';
import { MissionService } from '@core/services/rh/mission.service';

@Component({
  selector: 'app-note-frais-prime',
  templateUrl: './note-frais-prime.component.html',
  styleUrl: './note-frais-prime.component.scss'
})
export class NoteFraisPrimeComponent implements OnInit {
  form: FormGroup;
  noteFrais: NoteFrais;
  userSession = Globals.user;
  loading:  boolean = false;

  edit: boolean = false;
  submit: boolean = false;
  title: string = '';

  constructor(
    public modal: NgbActiveModal,
    private modalService: NgbModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private noteService: NoteFraisService,
    private missionService: MissionService
  ) {
    this.edit = this.noteService.edit;
    this.noteFrais = this.noteService.getNoteFrais();
    this.title = "Modifier les per diem";
    this.missionService.show(this.noteFrais.mission.uuid).subscribe(res => {
      if(res){
        this.loadPrime(res)
      }
    })
    this.newForm();
  }

  ngOnInit() {
  }

  newForm() {
    this.form = this.formBuild.group({
      id: [null],
      uuid: [null],
      montant: [0],
      note: [this.noteFrais.uuid, [Validators.required]],
      primes: this.formBuild.array([], Validators.minLength(1)),
    });
  }

  loadPrime(mission) {
    var primes = mission.note.primes
    primes.forEach((item) => {
      this.primes.push(
        this.formBuild.group({
          uuid: [item.uuid],
          nom: [item.participant.agent ? item.participant.agent.nom : item.participant.nom],
          responsabilite: [item.participant.responsabilite],
          nbJ: [mission.nbJ, [Validators.required]],
          montantU: [item.montantU, [Validators.required]],
          forfait: [item.forfait, [Validators.required]],
          retenu: [item.retenu, [Validators.required]],
          montant: [item.montant, [Validators.required]],
          participant: [item.participant.uuid]
        })
      )
    })
  }
  onCalcul(item) {
    let prime = (item.get('montantU').value * (item.get('nbJ').value - 1)) + 10000;
    let montant = 0;
    let total = 0;
    montant = (prime + item.get('forfait').value) - item.get('retenu').value > 0 ? (prime + item.get('forfait').value) - item.get('retenu').value : 0
    item.get('montant').setValue(montant)

    this.primes.controls.forEach(key =>{ total = total + key.get('montant').value  })
    this.f['montant'].setValue(total)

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
      this.noteService.editPrime(form).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('option');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'PRIME_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'PRIME_ADD', payload: res.data});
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
  get primes() { return this.form.get('primes') as FormArray; }
}

