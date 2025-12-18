import { Component, ElementRef, NgZone, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Ressource } from '@core/models/ressource/ressoure';
import { Agent } from '@core/models/rh/agent';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { RessourceService } from '@core/services/ressource/ressource.service';
import { AgentService } from '@core/services/rh/agent.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';
import * as $ from 'jquery';
import { Globals } from '@core/helpers/globals';
import { EntrepotService } from '@core/services/moyens-generaux/entrepot.service';
declare var google: any;
declare var $: any;

@Component({
  selector: 'app-entrepot-add',
  templateUrl: './entrepot-add.component.html',
  styleUrl: './entrepot-add.component.scss'
})
export class EntrepotAddComponent {

  title: string = '';
  form: FormGroup;
  ressourceForm: FormGroup;
  ressourceSelected: any
  curentUser = Globals.user;

  ressourceList: any[] = []
  uniteSelected: string = ''
  edit: boolean = false;
  submit: boolean = false;
  ressources: Ressource[] = [];
  agentSelected: any;
  typeRessource: any;
  agent: Agent;
  indexP: number = 0;
  loading: boolean = false;
  disabled: boolean = false;
  validation = GlobalComponent.validation;
  @ViewChild('departInput') departInput!: ElementRef;
  @ViewChild("search", { static: false }) searchElementRefA: ElementRef;

    // Services Google Maps
  private geocoder!: google.maps.Geocoder;
  private directionsService!: google.maps.DirectionsService;
  private distanceMatrixService!: google.maps.DistanceMatrixService;
  private autocompleteDepart!: google.maps.places.Autocomplete;
  private autocompleteArrive!: google.maps.places.Autocomplete;
  
  // Variables temporaires pour les coordonnées
  private currentDepartCoords: google.maps.LatLngLiteral | null = null;
  private currentArriveCoords: google.maps.LatLngLiteral | null = null;
  private index = 0;


  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private agentService: AgentService,
    private uploadService: FolderUploadService,
    private entrepotService: EntrepotService,
    private ressourceService: RessourceService,
    private ngZone: NgZone    
  ) {
    this.getRessources();
    this.edit = this.entrepotService.edit;
    this.title = (!this.edit) ? 'Ajouter un entrepôt' : "Modifier l'entrepôt";
    this.newForm();
  }

  ngOnInit() {
    this.initializeGoogleMapsServices();
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      libelle: [null, [Validators.required]],
      ville: [null, [Validators.required]],
      agent: [this.curentUser.uuid, [Validators.required]],
      stocks: this.formBuild.array([])
    });
    this.ressourceForm = this.formBuild.group({
      id: [null],
      uuid: [null],
      unite: [null],
      quantite: [null],
      ressource: [null],
      ressourceSelected: [null],
    });
  }

    ngAfterViewInit(): void {
    // Forcer l'initialisation de l'autocomplétion après que la vue soit initialisée
    setTimeout(() => {
      if (typeof google !== 'undefined' && google.maps && google.maps.places) {
        this.initializeAutocomplete();
      }
    }, 1000);
  }
   
   private initializeAutocomplete(): void {
    // Vérifier si Google Maps API est disponible
    if (typeof google === 'undefined' || !google.maps || !google.maps.places) {
      console.warn('Google Maps Places API non encore disponible');
      return;
    }
    this.setupCoordinateAutocomplete();
  }
    private setupCoordinateAutocomplete(): void {
    try {
      console.log('Configuration autocomplétion coordonnées...');
      
      // Autocomplétion pour le départ (coordonnées)
      this.autocompleteDepart = new google.maps.places.Autocomplete(
        this.departInput.nativeElement,
        { 
          types: ['geocode'],
          fields: ['formatted_address', 'geometry', 'name']
        }
      );

      this.autocompleteDepart.addListener('place_changed', () => {
        this.ngZone.run(() => {
          const place = this.autocompleteDepart.getPlace();
          if (place.geometry && place.geometry.location) {
            this.currentDepartCoords = {
              lat: place.geometry.location.lat(),
              lng: place.geometry.location.lng()
            };
            this.form.patchValue({
              ville: place.formatted_address || place.name
            });
          }
        });
      });

      // Autocomplétion pour l'arrivée (coordonnées)
      this.autocompleteArrive = new google.maps.places.Autocomplete(      
        { 
          types: ['geocode'],
          fields: ['formatted_address', 'geometry', 'name']
        }
      );

      this.autocompleteArrive.addListener('place_changed', () => {
        this.ngZone.run(() => {
          const place = this.autocompleteArrive.getPlace();
          if (place.geometry && place.geometry.location) {
            this.currentArriveCoords = {
              lat: place.geometry.location.lat(),
              lng: place.geometry.location.lng()
            };
            this.form.patchValue({
              ville: place.formatted_address || place.name
            });
          }
        });
      });
    } catch (error) {
      console.error('Erreur lors de la configuration autocomplétion coordonnées:', error);
    }
  }

  private initializeGoogleMapsServices(): void {
    // Vérifier si Google Maps est disponible
    if (typeof google !== 'undefined' && google.maps) {
      this.geocoder = new google.maps.Geocoder();
      this.directionsService = new google.maps.DirectionsService();
      this.distanceMatrixService = new google.maps.DistanceMatrixService();
    } else {
      console.warn('Google Maps API pas encore chargée, services initialisés plus tard');
    }
  }
  editForm() {
    if (this.edit) {
      const data = { ...this.entrepotService.getEntrepot() };
      this.agentSelected = data.chef;
      this.form.patchValue(data);
      this.f['agent'].setValue(data.chef.uuid)
    }
  }

  setAgentUuid(uuid) {
    if (uuid) {
      this.f['agent'].setValue(uuid);
      this.onLoadAgent(uuid);
    } else {
      this.f['agent'].setValue(null);
    }
  }
  selectRessource($event) {
    console.log('event', $event)
    if ($event) {
      this.r['ressource'].setValue($event.uuid);
      this.ressourceSelected = this.ressources.find(res => {
        return res.id === $event.id;
      });
      this.uniteSelected = $event.unite;
    } else {
      this.r['ressource'].setValue(null);
      this.uniteSelected = null
      this.ressourceSelected = null
    }
  }
  onLoadRessource(uuid) {
    this.ressourceService.index(uuid).subscribe((res: any) => {
      if (res) {
        this.ressourceSelected = res.data;
        console.log('ressourceSelected', this.ressourceSelected)
      }
    });
  }
  getRessources() {
    this.ressourceService.index(null, null, null, null, null, "budget").subscribe(res => {
      if (res) {
        this.ressources = res;
      }
    });
  }
  onLoadAgent(uuid) {
    console.log('agent', this.agent)

    if (!this.agent) {
      console.log('uuid', uuid)

      this.agentService.show(uuid).subscribe((res: any) => {
        if (res) {
          console.log('res', res)
          if (res.contrat) {
            return this.agent = res;
          } else {
            this.agentSelected = null;
            Swal.fire(
              'Attention !',
              'Cet agent n\'a pas de contrat valide !',
              'warning'
            );
          }
        }
      });
    }
  }
  onDemandeur() {
    if (this.form.value.demandeur == 'LUI-MEME') {
      this.f['agent'].setValue(this.curentUser.uuid);
    } else {
      this.agentSelected = null;
      this.f['agent'].setValue(null);
    }
  }
  addBesoin() {
    const verif = this.stocks.value.filter(item => item.ressource === this.ressourceForm.value.ressource)
    if (verif.length == 0) {
      this.stocks.push(
        this.formBuild.group({
          uuid: [null],
          id: [null],
          index: [this.indexP++],
          ressource: [this.ressourceSelected.uuid, [Validators.required]],
          libelle: [this.ressourceSelected.libelle, [Validators.required]],
          unite: [this.ressourceSelected.unite],
          quantite: [this.ressourceForm.value.quantite, [Validators.required]]
        })
      );
      for (var i = 0; i < this.ressourceList.length; i++) {
        if (this.ressourceList[i].uuid == this.ressourceSelected.uuid) {
          this.ressourceList.splice(i, 1);
        }
      }
      this.ressourceForm.reset();
    } else {
      Swal.fire('Attention !', 'Cette ressource à été déjà ajouté à la liste de stocks !', 'warning');
    }
  }

  onKeyPress() {
    $('.pac-container').css("z-index", "999999")
  }

  onDeleteRessource(i) { this.stocks.removeAt(i) }

  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      const data = this.uploadService.onSaveFormData(form, null, null);
      this.entrepotService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'STOCK_UPDATED', payload: res.data });
            } else {
              this.form.reset()
              this.emitter.emit({ action: 'STOCK_ADD', payload: res.data });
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

  __test() {
    $('.pac-container').css("z-index", "999999")
  }
  onClose() {
    this.form.reset()
    this.modal.close('ferme');
  }
  get f() { return this.form.controls; }
  get r() { return this.ressourceForm.controls; }
  get stocks() { return this.form.get('stocks') as FormArray; }

}
