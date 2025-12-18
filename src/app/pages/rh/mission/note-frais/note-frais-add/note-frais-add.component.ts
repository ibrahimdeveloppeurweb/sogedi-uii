import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Carburant } from '@core/models/parc-auto/carburant';
import { Agent } from '@core/models/rh/agent';
import { Mission } from '@core/models/rh/mission';
import { NoteFrais } from '@core/models/rh/note-frais';
import { ParticipantMission } from '@core/models/rh/participant-mission';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { CarburantService } from '@core/services/parc-auto/carburant.service';
import { ParametreService } from '@core/services/parc-auto/parametre.service';
import { AgentService } from '@core/services/rh/agent.service';
import { MissionService } from '@core/services/rh/mission.service';
import { NoteFraisService } from '@core/services/rh/note-frais.service';
import { ParticipantService } from '@core/services/rh/participant.service';
import { RhService } from '@core/services/rh/rh.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { ThemeOptions } from 'src/app/theme-options';
import { Location } from '@angular/common';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { NoteFraisCarburationComponent } from '../note-frais-carburation/note-frais-carburation.component';
import { NoteFraisPrimeComponent } from '../../note-frais-prime/note-frais-prime/note-frais-prime.component';
import { NoteFraisOptionsComponent } from '../../note-frais-options/note-frais-options/note-frais-options.component';

@Component({
  selector: 'app-note-frais-add',
  templateUrl: './note-frais-add.component.html',
  styleUrl: './note-frais-add.component.scss'
})

export class NoteFraisAddComponent implements OnInit {

  @Input() mission: Mission;
  rotate = true;
  totalHT = 0;
  totalTva = 0;
  totalRemise = 0;
  totalTtc = 0;

  // google maps zoom level
  zoom: number = 13;

  // initial center position for the map
  fenway = { lat: 7.539989, lng: -5.547080 };
  lat: number = 7.539989;
  lng: number = -5.547080;

  public origins: any;
  public origins2: any;
  public destinations: any;
  public destinations2: any;

  latitude: number = 0;
  longitude: number = 0;
  latitude2: number = 0;
  longitude2: number = 0;
  adressDepart: any;
  adressArrive: any;
  distance = 0;
  mapId: any;

  mapType = 'roadmap';
  travelMode: any;

  mapData = []
  markerOptions = { origin: { draggable: true, title: 'DEPART', label: { color: 'white', text: 'D' } }, destination: { draggable: true, label: { color: 'white', text: 'F' } , zoom: 13} };
  renderOptions: google.maps.DirectionsRendererOptions = { suppressMarkers: true };
  address: string;
  private geoCoder;
  form: FormGroup;
  @ViewChild("search", { static: false }) searchElementRef: ElementRef;
  @ViewChild("search2", { static: false }) searchElementRef2: ElementRef;

  carburantSelected: any;
  carburantSelectedEdit: boolean = false;
  edit: boolean = true;
  submit: boolean = false;
  required = {};
  userSession = {};
  carburant: Carburant;
  type: string = 'MISSION'
  nbreJour = 0;
  kilometrage: any;
  totalCarburations: number = 0;
  totalPrimeExternes: number = 0;
  totalPrimeInternes: number = 0;
  totalOptions: number = 0;
  totalAllerRetour: number = 0;
  totalNote: number = 0;
  agent: Agent;
  prime = 0;
  primeExterne = 0;
  totalSupplementaire = 0;
  participant: ParticipantMission;
  typeTransport: string = '';
  niveau: string = null;
  uuid: string = null;
  index: number = 0;
  noteFrais: NoteFrais;
  readonly: boolean = true

  constructor(
    private route: ActivatedRoute,
    private modalService: NgbModal,
    private formBuild: FormBuilder,
    private carburantService: CarburantService,
    private missionService: MissionService,
    private parametreParcAuto: ParametreService,
    private agentService: AgentService,
    private participantService: ParticipantService,
    private uploadService: FolderUploadService,
    private noteFraisService: NoteFraisService,
    private emitter: EmitterService,
    private rhService: RhService,
    private _location: Location,
    private permissionsService: NgxPermissionsService,
    private tokenService: TokenStorageService
  ) {
    const groupe = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(groupe);
    let params = this.route.snapshot.params['id']
    const explode = params.split("_")
    this.niveau = explode[1]
    this.uuid = explode[0] ? explode[0] : this.route.snapshot.params['id']
    this.parametreParcAuto.index().subscribe((res: any) => {
      if (res) {
        this.kilometrage = res.Kilometrage;
        this.prime = res.prime;
        this.primeExterne = res.primeExterne;
      }
    });
    this.newForm();
  }

  ngOnInit() {
    this.onChangeLoad(this.type);
    this.onCalculTotal()
    console.log("mission",this.mission);
    
  }
  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      mission: [null],
      carburations: this.formBuild.array([]),
      primes: this.formBuild.array([]),
      primesInternes: this.formBuild.array([]),
      primesExternes: this.formBuild.array([]),
      options: this.formBuild.array(this.itemOption()),
      nbreP: [0],
      totalTransport: [0],
      transport: [0],
      montantPrime: [0, [Validators.required]],
      montantCarburation: [0, [Validators.required]],
      montantTva: [0, [Validators.required]],
      montantRemise: [0, [Validators.required]],
      montantHt: [0, [Validators.required]],
      montantTtc: [0, [Validators.required]],
      montant: [0, [Validators.required]],
      nbParticipants: [0, [Validators.required]],
      montantUnitaire: [0, [Validators.required]],
      montantTotal: [0, [Validators.required]],
    });
  }
  editForm(mission?) {
    this.edit = true;
    this.newForm();
    this.f['uuid'].setValue(this.noteFrais.uuid)
    this.f['mission'].setValue(this.noteFrais.mission.uuid)
    const particiapntsInterne = this.noteFrais.primes.filter(item => item.participant.type  === 'INTERNE');
    const particiapntsExterne = this.noteFrais.primes.filter(item => item.participant.type === 'EXTERNE');
    const carburations = this.noteFrais.carburations;
    const options = this.noteFrais.optionNotes;
    if(particiapntsInterne.length > 0) {
      particiapntsInterne.forEach((item) => {
        this.primesInternes.push(
          this.formBuild.group({
            uuid: [item.participant.uuid],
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
      });
    }
    this.onCalculMontantPrimeInternes()
    if(particiapntsExterne.length > 0) {
      particiapntsExterne.forEach((itemExt) => {
        this.primesExternes.push(
          this.formBuild.group({
            uuid: [itemExt.participant.uuid],
            nom: [itemExt.participant.nom],
            responsabilite: [itemExt.participant.nom],
            nbJ: [mission.nbJ, [Validators.required]],
            montantU: [itemExt.montantU, [Validators.required]],
            forfait: [itemExt.forfait, [Validators.required]],
            retenu: [itemExt.retenu, [Validators.required]],
            montant: [itemExt.montant, [Validators.required]],
            participant: [itemExt.participant.uuid]
          })
        )
      })
    }
    this.onCalculMontantPrimeExternes()
    if(carburations.length > 0) {
      if (mission.typeV === "SERVICE") {
        carburations.forEach((itemCarb) => {
          this.carburations.push(
            this.formBuild.group({
              libelle: [itemCarb.vehicule.libelle],
              distance: [mission.dist],
              carburant: [itemCarb.carburant.uuid],
              carburantSelected: [itemCarb.carburant.libelle],
              carburantSelectedEdit: true,
              prix: [itemCarb.carburant.montant, [Validators.required, Validators.min(0)]],
              kilometrage: [itemCarb.kilometrage, [Validators.required, Validators.min(0)]],
              montant: [itemCarb.montant, [Validators.required, Validators.min(0)]],
              vehicule: [itemCarb.vehicule.uuid]
            })
          )
          this.carburantSelected = itemCarb.carburant;
        })
        this.onCalculMontantCaburantsTotal();
      }else{
        carburations.forEach((itemCarb) => {
          this.carburations.push(
            this.formBuild.group({
              libelle: [itemCarb.vehicule.libelle],
              distance: [mission.dist],
              carburant: [itemCarb.carburant.uuid],
              carburantSelected: [itemCarb.carburant.libelle],
              carburantSelectedEdit: true,
              prix: [itemCarb.carburant.montant, [Validators.required, Validators.min(0)]],
              kilometrage: [mission.assignation === "ASSIGNER" ? itemCarb.kilometrage : itemCarb.kilometrageE, [Validators.required, Validators.min(0)]],
              montant: [mission.assignation === "ASSIGNER" ? itemCarb.montant : itemCarb.montantE, [Validators.required, Validators.min(0)]],
              vehicule: [itemCarb.vehicule.uuid]
            })
          )
          this.carburantSelected = itemCarb.carburant;
        })
        this.onCalculMontantCaburantsTotal();
      }
    }
    if(options.length > 0) {
      options.forEach((itemOption) => {
        this.options.push(
          this.formBuild.group({
            uuid: [itemOption.uuid],
            id: [itemOption.id],
            index: [this.index++],
            libelle: [itemOption.libelle],
            prix: [itemOption.prix],
            qte: [itemOption.qte],
            tva: [itemOption.tva],
            remise: [itemOption.remise],
            total: [itemOption.total]
          })
        )
      })
    }

    this.onCalculMontantOptionTotals();
    if(this.mission.typeV === "TP_COMMUN" || this.mission.typeV === "AVION") {
      if (mission.typeV === "TP_COMMUN") {
        this.typeTransport = "TRANSPORT EN COMMUN"
      } else {
        this.typeTransport = "TRANSPORT EN AVION"
      }
      this.f['nbreP'].setValue(this.mission.participants.length)
      this.f['transport'].setValue(this.mission.transport)
      this.f['totalTransport'].setValue(this.noteFrais.montantCarburation)
    }
    this.onCalculMontantTransport();
  }

  onEditCaburantSelect(row) {
    this.carburantSelected = null;
    row.controls.prix.setValue(0);
    row.controls.kilometrage.setValue(0);
    row.controls.montant.setValue(0);
    this.onCalculMontantCaburantsTotal();
    this.carburant = null;
    row.controls.carburantSelectedEdit.setValue(false);
  }
  onChangeLoad(type): void {
    if (this.mission) {
      this.f['mission'].setValue(this.mission.uuid);
      this.noteFraisService.index(this.uuid ).subscribe((res: any) => {
        if (res[0]) {
          this.noteFraisService.edit = true;
          this.edit = true;
          this.noteFrais = res[0];
          this.noteFraisService.setNoteFrais(this.noteFrais)
          const data = {...this.noteFraisService.getNoteFrais()};
          this.form.patchValue(data);
          this.editForm(this.mission);
        }
      });
    }
  }
  editNote(){

  }
  setCarburantUuid(uuid, row) {
    if (uuid) {
      this.carburant = null;
      this.onLoadCarburant(uuid, row);
    } else {
      row.controls.prix.setValue(0);
      row.controls.kilometrage.setValue(0);
      row.controls.montant.setValue(0);
      this.onCalculMontantCaburantsTotal();
      this.carburant = null;
    }
  }
  onLoadCarburant(uuid, row) {
    if(!this.carburant){
      this.carburantService.show(uuid).subscribe((res: any) => {
        if (res) {
          this.carburant = res.data;
          row.controls.carburant.setValue(uuid);
          row.controls.prix.setValue(this.carburant.montant);
          row.controls.kilometrage.setValue(this.kilometrage);
          row.controls.montant.setValue(this.onCalculeCarburation(row.controls.distance.value, this.carburant.montant, this.kilometrage));
          row.controls.kilometrage.setValue(this.ongetLitreTotalCarburent(row.controls.distance.value, this.kilometrage));
          this.onCalculMontantCaburantsTotal();
        }
      });
    }
  }
  change(event: google.maps.DirectionsResult) {
    const start = event.routes[0].legs[0].start_location;
    const end = event.routes[0].legs[0].end_location;
  }
  itemOption(): FormGroup[] {
    const arr: any[] = [];
    if (this.edit == false) {
      arr.push(
        this.formBuild.group({
          uuid: [null],
          id: [null],
          index: [this.index++],
          libelle: [null],
          prix: [0],
          qte: [1],
          tva: [0],
          remise: [0],
          total: [0]
        })
      );
    }
    return arr;
  }
  onAddSupplmentaires() {
    this.modalService.dismissAll();
    this.noteFraisService.setNoteFrais(this.noteFrais);
    this.modal(NoteFraisOptionsComponent, "modal-basic-title", "xl", true, "static");
  }
  editPrime(){
    this.modalService.dismissAll();
    this.noteFraisService.setNoteFrais(this.noteFrais);
    this.modal(NoteFraisPrimeComponent, "modal-basic-title", "xl", true, "static");
  }
  editCarburation(){
    this.modalService.dismissAll();
    this.noteFraisService.setNoteFrais(this.noteFrais);
   this.modal(NoteFraisCarburationComponent, "modal-basic-title", "xl", true, "static");
  }
  onAddOption() {
    return this.options.push(
      this.formBuild.group({
        uuid: [null],
        index: [this.index++],
        id: [null],
        libelle: [null],
        prix: [0],
        qte: [1],
        tva: [0],
        remise: [0],
        total: [0]
      })
    );
  }
  onDeleteOption(row) {
    const index = this.options.controls.indexOf(row);
    this.totalNote = this.totalNote - row.value.total;
    this.options.removeAt(this.options.value.findIndex(item => item.index === index ))
    this.onCalculMontantOptionTotals();
  }
  onCalculeCarburation(kilometrage, prixCarburant, nbreLitreKm) {
    if (
      (kilometrage !== null || kilometrage !== 0) &&
      (prixCarburant !== null || prixCarburant !== 0) &&
      (nbreLitreKm !== null || nbreLitreKm !== 0)
    ) {
      return (kilometrage * prixCarburant * nbreLitreKm);
    }
    return 0;
  }
  ongetLitreTotalCarburent(kilometrage, nbreLitreKm) {
    if (
      (kilometrage !== null || kilometrage !== 0) &&
      (nbreLitreKm !== null || nbreLitreKm !== 0)
    ) {
      return kilometrage * nbreLitreKm;
    }
    return 0;
  }
  ongetPrime(row) {
    row.controls.montant.setValue(this.onCalculePrime( row.controls.montantU.value,  row.controls.nbJ.value))
    this.onCalculMontantPrimeExternes();
  }
  onCalculMontantTransport() {
    this.totalAllerRetour = 0;
    if(this.f['transport'].value != null && this.f['transport'].value > 0) {
      this.f['totalTransport'].setValue(this.f['transport'].value * this.f['nbreP'].value)
      this.totalAllerRetour = this.f['transport'].value * this.f['nbreP'].value
      this.f['montantTotal'].setValue(this.f['totalTransport'].value)
      this.f['nbParticipants'].setValue(this.f['nbreP'].value)
      this.f['montantUnitaire'].setValue(this.f['transport'].value)
      this.onCalculTotal();
    }

  }
  onCalculePrime(nbreJour, prime) {
    if (
      (nbreJour !== null || nbreJour !== 0) &&
      (prime !== null || prime !== 0)
    ) {
      return (nbreJour * prime);
    }
    return 0;
  }
  onCalculPrimeWithForfaite(row) {
    const forfait = row.controls.forfait.value
    const retenu = row.controls.retenu.value
    const jour = row.controls.nbJ.value
    const prime = row.controls.montantU.value
    if(
      (forfait !== null || forfait >= 0 ) &&
      (retenu !== null || retenu >= 0 )
      ) {
        row.controls.montant.setValue(((parseInt(jour, 10) * parseInt(prime, 10)) + parseInt(forfait, 10) - parseInt(retenu)))
        this.onCalculMontantPrimeInternes();
      }
  }
  onCalculeOption(row) {
    const libelle = row.controls.libelle.value
    const qte = row.controls.qte.value
    const prix = row.controls.prix.value
    const tva = row.controls.tva.value
    const remise = row.controls.remise.value
    if(libelle != null || libelle != '') {
      if(
        (qte !== null || qte > 0 ) &&
        (prix !== null || prix > 0 ) && (tva >= 0 && remise >= 0)
        ) {
          row.controls.total.setValue(((qte * prix) + ((qte * prix)  * (tva/100))) - remise)
          if (row.controls.total.value > 0) {
            this.onCalculMontantOptionTotals();
          }
      }
    } else {
      row.controls.total.setValue(0)
    }
  }
  onCalculMontantCaburantsTotal() {
    this.totalCarburations = 0;
    this.carburations.controls.forEach((items) => {
      if(items.status === 'VALID') {
        this.totalCarburations = this.totalCarburations + items.value.montant
      }
    });
    this.onCalculTotal();
  }
  onCalculMontantPrimeExternes() {
    this.totalPrimeExternes = 0;
    this.primesExternes.controls.forEach((items) => {
      if(items.status === 'VALID') {
        this.totalPrimeExternes = this.totalPrimeExternes + items.value.montant
      }
    });
    this.onCalculTotal();
  }
  onCalculMontantPrimeInternes() {
    this.totalPrimeInternes = 0;
    this.primesInternes.controls.forEach((items) => {
      if(items.status === 'VALID') {
        this.totalPrimeInternes = this.totalPrimeInternes + items.value.montant
      }
    });
    this.onCalculTotal();
  }
  onCalculMontantOptionTotals() {
    this.totalOptions = 0;
    this.totalTva = 0;
    this.totalRemise = 0;
    this.totalHT = 0;
    this.options.controls.forEach((items) => {
      if(items.status === 'VALID') {
        this.totalOptions = this.totalOptions + items.value.total
        this.totalTva = this.totalTva + ((items.value.qte * items.value.prix)  * (items.value.tva/100))
        this.totalRemise = this.totalRemise + items.value.remise
        this.totalHT = this.totalHT + (items.value.qte * items.value.prix)
      }
    });
    this.onCalculTotal();
  }
  onCalculTotal() {
    this.totalTva = 0;
    this.totalRemise = 0;
    this.totalHT = 0;
    this.totalTtc = 0;
    this.totalNote = this.totalCarburations + this.totalOptions + this.totalPrimeExternes + this.totalPrimeInternes + this.totalAllerRetour;
    this.options.controls.forEach((items) => {
      if(items.status === 'VALID') {
        this.totalTva = this.totalTva + ((items.value.prix * items.value.qte) *(items.value.tva)/100);
        this.totalRemise = this.totalRemise + items.value.remise
        this.totalHT = this.totalHT + (items.value.qte * items.value.prix)
        this.totalTtc = this.totalTtc + items.value.total
      }
    });
  }

  onCalculSupp() {
    let totalSupplementaire = 0;
    if(this.noteFrais.supplementaires && this.noteFrais.supplementaires.length > 0) {
      this.noteFrais.supplementaires.forEach(item => {
        totalSupplementaire += item.total
      })
      this.totalSupplementaire = totalSupplementaire
    } else {
      this.totalSupplementaire = 0;
    }
  }

  get f() {return this.form.controls;}

  onSubmit() {
    this.submit = true;
    this.f['montant'].setValue(this.totalNote)
    this.f['montantTtc'].setValue(this.totalOptions)
    this.f['montantHt'].setValue(this.totalHT)
    this.f['montantTva'].setValue(this.totalTva)
    this.f['montantRemise'].setValue(this.totalRemise)
    this.f['montantPrime'].setValue(this.totalPrimeInternes + this.totalPrimeExternes)
    this.primesExternes.controls.forEach((item) => {
      this.primes.push(item)
    })
    this.primesInternes.controls.forEach((item) => {
      this.primes.push(item)
    })
    if(this.mission.typeV === "TP_COMMUN" || this.mission.typeV === "AVION") {
      this.f['montantCarburation'].setValue(this.totalAllerRetour)
    } else {
      this.f['montantCarburation'].setValue(this.totalCarburations)
    }
    if (this.form.valid) {
      const form = this.form.getRawValue();
      const data = this.uploadService.onSaveFormData(form);
      this.noteFraisService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.onChangeLoad(this.type);
            if (this.form.getRawValue().uuid) {
              this.emitter.emit({action: 'MISSION_FRAIS_UPDATED', payload: res.data});
            } else {
              this.form.reset()
              this.emitter.emit({action: 'MISSION_FRAIS_ADD', payload: res.data});
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }
  validationDAFP(item) {
    this.missionService.setMission(item);
    this.missionService.edit = false;
   // this.modal(MissionValidationComponent, 'modal-basic-title', 'xl', true, 'static');
  }

  editFrais(row){
    this.missionService.setMission(row);
   // this.modal(NoteFraisEditComponent, 'modal-basic-title', 'xl', true, 'static');
  }

  back() {
    this._location.back();
  }

  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      windowClass: style,
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
    }, (reason) => {});
  }
  get carburations() { return this.form.get('carburations') as FormArray; }
  get primes() { return this.form.get('primes') as FormArray; }
  get primesInternes() { return this.form.get('primesInternes') as FormArray; }
  get primesExternes() { return this.form.get('primesExternes') as FormArray; }
  get options() { return this.form.get('options') as FormArray; }

}
