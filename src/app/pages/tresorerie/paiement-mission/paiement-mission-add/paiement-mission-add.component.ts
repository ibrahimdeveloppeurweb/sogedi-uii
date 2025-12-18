
import { environment } from '@env/environment';
import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { Mission } from '@core/models/rh/mission';
import { Demande } from '@core/models/rh/demande';
import { PaiementMission } from '@core/models/tresorerie/paiement-mission';
import { Journee } from '@core/models/tresorerie/journee';
import { Tresorerie } from '@core/models/tresorerie/tresorerie';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Globals } from '@core/helpers/globals';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { EmitterService } from '@core/services/extra/emitter.service';
import { JourneeService } from '@core/services/tresorerie/journee.service';
import { MissionService } from '@core/services/rh/mission.service';
import { DemandeService } from '@core/services/rh/demande.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { TresorerieService } from '@core/services/tresorerie/tresorerie.service';
import { PaiementMissionService } from '@core/services/tresorerie/paiement-mission.service';

@Component({
  selector: 'app-paiement-mission-add',
  templateUrl: './paiement-mission-add.component.html',
  styleUrls: ['./paiement-mission-add.component.scss']
})
export class PaiementMissionAddComponent implements OnInit {
  publicUrl = environment.publicUrl;
  title: string = '';
  mission: Mission;
  demande: Demande;
  paiement: PaiementMission;
  journee: Journee;
  tresorerie: Tresorerie;
  form: FormGroup;
  edit: boolean = false;
  submit: boolean = false;
  required = Globals.required;
  totalFrais = 0;
  montant = 0;
  uuid = null;

  modeRow = [
    { label: 'ESPECE', value: 'ESPECE'},
    { label: 'CHEQUE', value: 'CHEQUE'},
    { label: 'VIREMENT', value: 'VIREMENT'},
    { label: 'MOBILE MONEY', value: 'MOBILE_MONEY'}
  ];

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private journeeService: JourneeService,
    private missionService: MissionService,
    private demandeService: DemandeService,
    private uploadService: FolderUploadService,
    private tresorerieService: TresorerieService,
    private paiementService: PaiementMissionService
  ) {
    this.edit = this.paiementService.edit;
    this.uuid = this.missionService.uuid;
    this.demande = this.demandeService.getDemande();
    this.journee = this.journeeService.getJournee();
    this.paiement = this.paiementService.getPaiement();
    this.tresorerie = this.tresorerieService.getTresorerie();
    this.title = (!this.edit) ? 'Ajouter un paiement' : "Modifier le paiement : " + this.paiement.libelle;
    this.newForm();

  }

  ngOnInit() {
    this.missionService.show(this.uuid).subscribe(res => {
      if (res) {
        this.mission = res;
        this.demande = res.demande;
        this.f['mission'].setValue(res.uuid)
        this.loadOption(res);
        this.editForm();
      }
    }, error => { });
  }

  editForm() {
    if (this.edit) {
      const data = { ...this.paiementService.getPaiement() };
      this.form.patchValue(data);
    }
  }
  newForm() {
    if (!this.edit) {
      this.form = this.formBuild.group({
        uuid: [null],
        id: [null],
        journee: [this.journee.uuid, [Validators.required]],
        tresorerie: [this.tresorerie.uuid, [Validators.required]],
        mission: [null, [Validators.required]],
        mode: ['ESPECE', [Validators.required]],
        date: [null, [Validators.required]],
        montant: [0, [Validators.required]],
        source: [null],
        numero: [null],
        motif: [null],
        options: this.formBuild.array([])
      });

    }
  }
  loadOption(mission) {
    if (!this.edit) {
      var note = mission.note
      if (note) {
        note.primes.forEach(item => {
          this.options.push(
            this.formBuild.group({
              uuid: [item.uuid],
              id: [item.id],
              agent: [item.participant.uuid, [Validators.required]],
              participant: [item.participant.agent ? item.participant.agent.title : item.participant.nom],
              numero: [item.participant.agent ? item.participant.agent.contact : item.participant.contact, [Validators.required]],
              prime: [item.impaye, [Validators.required]],
              source: [null, [Validators.required]],
              frais: [0, [Validators.required]],
              total: [0, [Validators.required]],
            })
          )
        });
      }
    }
  }
  onChangeFrais(){
    var frais = 0;
    var montant = 0;
    var total = 0;
    this.options.controls.forEach(item =>{
      frais = frais + item.get('frais').value
      montant = montant + (item.get('prime').value + item.get('frais').value)
    })
    this.totalFrais = frais
  }
  onConfirme() {
    Swal.fire({
       title: '',
      text: 'Voulez-vous vraiment valider l\'enregistrement ?',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="ri-check-3-line"></i> Valider',
      confirmButtonColor: '#1bc943',      
    }).then((willDelete) => {
      if (!willDelete.dismiss) {
        this.onSubmit();
      }
    });
  }
  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      const data = this.uploadService.onSaveFormData(form);
      this.paiementService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'PAIEMENT_UPDATE', payload: res.data });
            } else {
              this.form.reset()
              res.data.forEach(item => {
                this.emitter.emit({ action: 'PAIEMENT_MISSION_ADD', payload: item.mission.demande });
              });

            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }
  onClose() {
    this.form.reset()
    this.modal.close('ferme');
  }
  get f() { return this.form.controls; }
  get options() { return this.form.get('options') as FormArray; }
}
