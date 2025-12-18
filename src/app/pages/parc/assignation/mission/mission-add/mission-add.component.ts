import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Globals } from '@core/helpers/globals';
import { Chauffeur } from '@core/models/parc-auto/chauffeur';
import { Vehicule } from '@core/models/parc-auto/vehicule';
import { Mission } from '@core/models/rh/mission';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { ChauffeurService } from '@core/services/parc-auto/chauffeur.service';
import { VehiculeService } from '@core/services/parc-auto/vehicule.service';
import { MissionService } from '@core/services/rh/mission.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-mission-add',
  templateUrl: './mission-add.component.html',
  styleUrl: './mission-add.component.scss'
})
export class MissionAddComponent {
  title: string = "";
  loading: boolean = false;
  parcSelected: any;
  mission: Mission;
  existingItineraries: any[] = [];
  vehicules: Vehicule[] = [];
  vehiculeesOld: Vehicule[] = [];
  chauffeurs: Chauffeur[] = [];
  chauffeursOld: Chauffeur[] = [];
  missions: Array<Mission> = [];
  form: FormGroup;
  dtOptions: any = {};
  submit: boolean = false;
  modifV: boolean = false;
  modifC: boolean = false;
  type: boolean = false;
  showCategorie: boolean = false;
  showChauffeur: boolean = true;
  required = Globals.required;
  questions = [
    { label: 'OUI', value: 'OUI' },
    { label: 'NON', value: 'NON' }
  ];

  // initial center position for the map
  latitude: number = 0;
  longitude: number = 0;
  lat: number = 7.539989;
  lng: number = -5.54708;
  travelMode: any;
  zoom: number = 13;
  uuid = null;

  mapData = []
  markerOptions = { origin: { draggable: false, title: 'DEPART', label: { color: 'white', text: 'D' } }, destination: { draggable: false, label: { color: 'white', text: 'F' } } };
  renderOptions: google.maps.DirectionsRendererOptions = { suppressMarkers: true };
  address: string;

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private vehiculeService: VehiculeService,
    private chauffeurService: ChauffeurService,
    private missionService: MissionService,
    private uploadService: FolderUploadService
  ) {
    this.type = this.missionService.getType();
    this.uuid = this.missionService.uuid;
    // this.showChauffeur = this.mission.typeV != "LOCATION"
    this.title = !this.type ? "Assignation de véhicule(s) à la mission" : "Détails de la mission";
    this.newForm();
    this.loadMap();
    if (this.uuid) {
      this.missionService.show(this.uuid).subscribe(res => {
        if (res) {
          this.mission = res;
          this.addOption();
          this.existingItineraries = res.itineraires?.map((item: any) => ({
            uuid: item.uuid,
            id: item.id,
            index: item.index || 0,
            type: item.type,
            departLat: item.departLat,
            departLng: item.departLng,
            arriveLat: item.arriveLat,
            arriveLng: item.arriveLng,
            depart: item.depart,
            arrive: item.arrive,
            distance: item.distance
          })) || [];
          this.loadVehicule(this.mission)
          this.loadChauffeur(this.mission);
        }
      }, error => { });
    }
  }

  ngOnInit(): void {
    this.dtOptions = Globals.dataTable;
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      mission: [null],
      assigneChauffeur: ['OUI', [Validators.required]],
      options: this.formBuild.array([])
    });
  }
  setZoom() {
    this.zoom = 13;
  }

  selectType(row) {
    if (row.value == 'OUI') {
      this.f['assigneChauffeur'].setValue(row.value)
      this.showChauffeur = true
    } else {
      this.f['assigneChauffeur'].setValue(row.value)
      this.showChauffeur = false
    }
  }

  loadMap() {
    if (this.mission) {
      this.mission.itineraires.forEach(item => {
        const data = {
          origins: { lat: item.departLat, lng: item.departLng },
          destinations: { lat: item.arriveLat, lng: item.arriveLng },
          lieuDepart: item.depart,
          lieuArrive: item.arrive,
          distance: item.distance
        };
        this.mapData.push(data);
      })
      this.mission.optionsV.forEach(item => {
        if (!item.categorie) {
          this.showCategorie = false
        } else {
          this.showCategorie = true
        }
      });
    }
  }
  loadChauffeur(mission) {
    this.chauffeurService.index(null, mission.uuid).subscribe(
      res => {
        this.chauffeurs = res
        this.chauffeurs.sort((a, b) => a.nbMission - b.nbMission);
        this.chauffeursOld = res
        this.chauffeursOld.sort((a, b) => a.nbMission - b.nbMission);
      },
      error => { }
    );
  }
  loadVehicule(mission) {
    const type = mission.typeV == "LOCATION" ? "LOCATION" : null
    this.vehiculeService.index(null, null, null, type, mission.uuid).subscribe(
      res => {
        this.vehicules = res;
        this.vehiculeesOld = res;
      },
      error => { }
    );
  }
  addOption() {
    this.mission.optionsV.forEach(items => {
      this.options.push(
        this.formBuild.group({
          id: [null],
          uuid: [items && items.uuid],
          demande: [items && items.libelle],
          categorie: [items && items.categorie ? items.categorie.libelle : null],
          vehicule: [items && items.vehicule ? (this.showCategorie == false ? items.vehicule.immatriculation + '/Marque: ' + items.vehicule.marque : items.vehicule.uuid) : null, [Validators.required]],
          vehiculeUuid: [items && items.vehicule ? items.vehicule.uuid : null],
          chauffeur: [items && items.vehicule && items.vehicule.chauffeur ? (this.showCategorie == false ? items.vehicule.chauffeur.agent.nom + '/Matricule' + items.vehicule.chauffeur.agent.matricule : items.vehicule.chauffeur.uuid) : null],
          chauffeurUuid: [items && items.vehicule && items.vehicule.chauffeur ? items.vehicule.chauffeur.uuid : null],
        })
      );
    });
  }

  selectedVehicule(uuid) {
    if (uuid) {
      this.modifV = true
      for (let control of this.options.controls) {
        this.vehicules = this.vehicules.filter(function (item) {
          return item.list.uuid != control.value.vehicule;
        });
      }
    } else {
      this.vehicules = this.vehiculeesOld
    }
  }

  selectedChauffeur(uuid) {
    if (uuid) {
      this.modifC = true
      for (let control of this.options.controls) {
        this.chauffeurs = this.chauffeurs.filter(function (item) {
          return item.uuid != control.value.chauffeur
        })
      }

    } else {
      this.chauffeurs = this.chauffeursOld
    }
     console.log('this.controls', this.options.controls)

  }
  onSubmit() {
    let title = "Voulez-vous vraiment enregistrer l'assignation pour cette mission?"
    Swal.fire({
      title: '',
      text: title,
      showCancelButton: true,
      confirmButtonText: '<i class="fas fa-check"></i> Valider',
      cancelButtonText: 'Annuler',
      confirmButtonColor: '#1bc943',
    }).then((result: any) => {
      if (result.dismiss) {
      } else {
        Swal.fire({
          title: "Attention après l'assignation, les véhicules et chauffeurs seront automatiquement indisponible à la date de début de la mission.",
          text: "Voulez-vous vraiment valider l'assignation ?",
          showCancelButton: true,
          confirmButtonText: '<i class="fas fa-check"></i> Oui',
          cancelButtonText: 'Non',
          confirmButtonColor: '#1bc943',
        }).then((result: any) => {
          if (result.dismiss) { } else { this.send() }
        })
      }
    })
  }
  send() {
    this.submit = true;
    if (this.form.value.options.length > 0 && this.form.valid) {
      let data = this.form.value;
      data.mission = this.mission.uuid;
      const form = this.uploadService.onSaveFormData(data);
      if (this.modifV == false && this.modifC == false && this.f['assigneChauffeur'].value == 'OUI') {
        this.options.controls = []
        this.mission.optionsV.forEach(items => {
          this.options.push(
            this.formBuild.group({
              id: [null],
              uuid: [items.uuid],
              demande: [items.libelle],
              categorie: [items.categorie.libelle],
              vehicule: [items && items.vehicule ? items.vehicule.uuid : null],
              chauffeur: [items && items.vehicule ? items.vehicule.chauffeur.uuid : null],
            })
          );
        });
        data = this.form.value;
      }

      this.vehiculeService.assign(form, "MISSION").subscribe(
        res => {
          if (res.status === "success") {
            this.modal.close("Success");
            this.modal.dismiss();
          }
        },
        error => { }
      );
    } else {
      return;
    }
  }
  onClose() {
    this.form.reset()
    this.modal.close('ferme');
  }

  onReset() {
    this.form.reset();
    this.options.controls = [];
    this.addOption();
  }
  get f() { return this.form.controls; }
  get options() { return this.form.get("options") as FormArray; }

}
