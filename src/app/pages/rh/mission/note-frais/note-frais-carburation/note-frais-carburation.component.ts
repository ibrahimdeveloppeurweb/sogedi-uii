
import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgbModal, NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { FormArray, Validators, FormBuilder, FormGroup } from '@angular/forms';
import { NoteFrais } from '@core/models/rh/note-frais';
import { EmitterService } from '@core/services/extra/emitter.service';
import { NoteFraisService } from '@core/services/rh/note-frais.service';
import { MissionService } from '@core/services/rh/mission.service';

@Component({
  selector: 'app-note-frais-carburation',
  templateUrl: './note-frais-carburation.component.html',
  styleUrl: './note-frais-carburation.component.scss'
})
export class NoteFraisCarburationComponent  implements OnInit {
  form: FormGroup;
  noteFrais: NoteFrais;
  // userSession = Globals.user;
  // required = Globals.required;
  loading:  boolean = false;
  edit: boolean = false;
  submitted: boolean = false;
  title: string = '';
  index = 0
  indexC = 0
  majorationRow = [
    { label: '0%', value: 0 },
    { label: '5%', value: 5 },
    { label: '10%', value: 10 },
    { label: '15%', value: 15 },
    { label: '20%', value: 20 },
    { label: '25%', value: 25 }
  ];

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
    this.title = "Modifier la carburation";
    this.missionService.show(this.noteFrais.mission.uuid).subscribe((res:any) => {
      if(res){

      this.f['majoration'].setValue(res.majorationPrc)
      this.f['majorationC'].setValue(res.majorationPrc)
        this.loadData(res)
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
      montant: [0, [Validators.required]],
      majoration: [0, [Validators.required]],
      majorationC: [0, [Validators.required]],
      distanceI: [0, [Validators.required]],
      distanceC: [0, [Validators.required]],
      distanceIM: [0, [Validators.required]],
      distanceCM: [0, [Validators.required]],
      distance: [0, [Validators.required]],
      note: [this.noteFrais.uuid, [Validators.required]],
      itineraires: this.formBuild.array([], Validators.minLength(1)),
      calendriers: this.formBuild.array([], Validators.minLength(1)),
    });
  }

  loadData(mission) {
    var itineraires = mission.itineraires
    var calendriers = mission.calendrierMissions
    let i = 0
    let ic = 0

    itineraires.forEach((item) => {
      i = i + item.distance
      this.itineraires.push(
        this.formBuild.group({
          uuid: [item.uuid],
          id: [item.id],
          index: [this.index++],
          type: [item.type, [Validators.required]],
          departLat: [item.departLat, [Validators.required]],
          departLng: [item.departLng, [Validators.required]],
          arriveLat: [item.arriveLat, [Validators.required]],
          arriveLng: [item.arriveLng, [Validators.required]],
          depart: [item.depart, [Validators.required]],
          arrive: [item.arrive, [Validators.required]],
          distance: [item.distance, [Validators.required]]
        })
      )
    })
    calendriers.forEach((item) => {
      ic = ic + (item.distance)
      this.calendriers.push(
        this.formBuild.group({
          uuid: [item.uuid],
          id: [item.id],
          index: [this.indexC++],
          type: [item.type, [Validators.required]],
          departLat: [item.departLat, [Validators.required]],
          departLng: [item.departLng, [Validators.required]],
          arriveLat: [item.arriveLat, [Validators.required]],
          arriveLng: [item.arriveLng, [Validators.required]],
          depart: [item.depart, [Validators.required]],
          arrive: [item.arrive, [Validators.required]],
          activite: [item.activite, [Validators.required]],
          observation: [item.observation],
          debut: [item.debut, [Validators.required]],
          fin: [item.fin, [Validators.required]],
          first: [item.first, [Validators.required]],
          distanceF: [item.distanceF, [Validators.required]],
          distance: [item.distance, [Validators.required]]
        })
      )
    })

    this.f['distanceI'].setValue(i)
    this.f['distanceC'].setValue(ic)

    this.onCalcul()
  }
  onCalculOption() {

    let i = 0
    let ic = 0
    this.itineraires.controls.forEach((item) => {
      i = i + item.get('distance').value
    })
    this.calendriers.controls.forEach((item) => {
      ic = ic + (item.get('distance').value)
    })
    this.f['distanceI'].setValue(i)
    this.f['distanceC'].setValue(ic)

    this.onCalcul()
  }

  onCalcul() {
    let maj = (this.f['distanceI'].value * this.f['majoration'].value) / 100;
    let majc = (this.f['distanceC'].value * this.f['majorationC'].value) / 100;;
    this.f['distanceIM'].setValue(maj + this.f['distanceI'].value)
    this.f['distanceCM'].setValue(majc + this.f['distanceC'].value)

    this.f['distance'].setValue(this.f['distanceIM'].value + this.f['distanceCM'].value)
  }
  onClose() {
    this.form.reset();
    this.modal.close('ferme');
  }
  reset() { this.form.reset();  }

  onDeleteItineraire(items, index) {
    const i = this.itineraires.controls.indexOf(items);
    this.itineraires.removeAt(i)
  }

  onDeleteCalendrier(items, index) {
    const i = this.calendriers.controls.indexOf(items);
    this.calendriers.removeAt(i)
  }

  onConfirm() {
      this.submitted = true;
      if (this.form.invalid) {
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
        } else if (result.dismiss === Swal.DismissReason.cancel) { }
      });
    }



  onSubmit() {
    if (this.form.valid) {
      const form = this.form.getRawValue();
      this.noteService.editCarburation(form).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('option');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'CARBURATION_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'CARBURATION_ADD', payload: res.data});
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
  get itineraires() { return this.form.get('itineraires') as FormArray; }
  get calendriers() { return this.form.get('calendriers') as FormArray; }
}

