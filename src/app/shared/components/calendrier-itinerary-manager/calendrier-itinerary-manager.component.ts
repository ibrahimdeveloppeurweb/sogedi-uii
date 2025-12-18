import Swal from 'sweetalert2';
import { GoogleMap } from '@angular/google-maps';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { Component, OnInit, ViewChild, ElementRef, NgZone, Input, Output, EventEmitter, OnDestroy, AfterViewInit, SimpleChange } from '@angular/core';
import { BsDatepickerModule, BsDatepickerConfig } from 'ngx-bootstrap/datepicker';


declare var google: any;
declare var $: any;

interface ItineraryData {
  uuid?: string;
  id?: string;
  index: number;
  type: 'COORDONNEE' | 'LIBELLE';
  departLat: number;
  departLng: number;
  arriveLat: number;
  arriveLng: number;
  depart: string;
  arrive: string;
  distance: number;
  date?: string;
  activite?: string;
  observation?: string;
}

interface MapData {
  index: number;
  origins: { lat: number; lng: number };
  destinations: { lat: number; lng: number };
  lieuDepart: string;
  lieuArrive: string;
  distance: number;
}

interface FormData {
  itineraries: ItineraryData[];
  totalDistance: number;
  majoration: number;
  totalDistanceWithMajoration: number;
  fin: string;
  debut: string;
  activite: string;
  observation: string;
}

@Component({
  selector: 'app-calendrier-itinerary-manager',
  templateUrl: './calendrier-itinerary-manager.component.html',
  styleUrl: './calendrier-itinerary-manager.component.scss'
})
export class CalendrierItineraryManagerComponent implements OnInit, AfterViewInit, OnDestroy {
  @Input() diplayTemplate: 'form'|'detail' = 'form';
  @Input() initialData: ItineraryData[] = [];
  @Output() itinerariesChange = new EventEmitter<FormData>();

  @ViewChild('departInput') departInput!: ElementRef;
  @ViewChild('arriveInput') arriveInput!: ElementRef;
  @ViewChild('map') map!: GoogleMap;

  itineraireForm: FormGroup;
  itineraires: ItineraryData[] = [];
  mapData: MapData[] = [];
  
  // Propriétés pour la carte
  mapCenter: google.maps.LatLngLiteral = { lat: 7.539989, lng: -5.547080 };
  @Input() mapZoom = 7;
  mapOptions: google.maps.MapOptions = {
    mapTypeId: 'roadmap',
    zoomControl: true,
    streetViewControl: false,
    fullscreenControl: true,
  };
  
  markers: any[] = [];
  directions: any[] = [];
  
  // Propriétés pour les calculs
  totalDistance = 0;
  majoration = 0;
  totalDistanceWithMajoration = 0;
  majorationOptions = [
    { value: 0, label: '0%' },
    { value: 5, label: '5%' },
    { value: 10, label: '10%' },
    { value: 15, label: '15%' },
    { value: 20, label: '20%' }
  ];

  // Services Google Maps
  private geocoder!: google.maps.Geocoder;
  private directionsService!: google.maps.DirectionsService;
  private distanceMatrixService!: google.maps.DistanceMatrixService;
  private autocompleteDepart!: google.maps.places.Autocomplete;
  private autocompleteArrive!: google.maps.places.Autocomplete;
  private autocompleteDepartLibelle!: google.maps.places.Autocomplete;
  private autocompleteArriveLibelle!: google.maps.places.Autocomplete;
  
  // Variables temporaires pour les coordonnées
  private currentDepartCoords: google.maps.LatLngLiteral | null = null;
  private currentArriveCoords: google.maps.LatLngLiteral | null = null;
  private index = 0;

  // Nouvelles propriétés pour la sélection de période
  selectedDateRange: Date[] = [];
  bsConfig: Partial<BsDatepickerConfig> = {
    isAnimated: true,
    dateInputFormat: 'DD/MM/YYYY',
    containerClass: 'theme-blue',
    selectFromOtherMonth: true,
    rangeInputFormat: 'DD/MM/YYYY',
    rangeSeparator: ' - ',
    showWeekNumbers: false,
    adaptivePosition: true
  };

  constructor(
    private formBuilder: FormBuilder,
    private ngZone: NgZone
  ) {
    this.itineraireForm = this.createItineraireForm();
  }

  ngOnInit(): void {
    this.initializeGoogleMapsServices();
    this.loadInitialData();
    
    // Attendre que Google Maps soit chargé avant d'initialiser l'autocomplétion
    this.waitForGoogleMapsAndInitialize();
  }
  
  ngOnChanges(changes: SimpleChange): void {
    if (changes['initialData'] && this.initialData && this.initialData.length > 0) {
      this.itineraires = [...this.initialData];
      this.updateMapData();
      this.onCalcul();
      this.emitChange();
      console.log("Itinéraires chargés depuis initialData:", this.itineraires);
    }
  }

  ngAfterViewInit(): void {
    // Forcer l'initialisation de l'autocomplétion après que la vue soit initialisée
    setTimeout(() => {
      if (typeof google !== 'undefined' && google.maps && google.maps.places) {
        this.initializeAutocomplete();
      }
    }, 1000);
  }

  private waitForGoogleMapsAndInitialize(): void {
    const checkGoogleMaps = () => {
      if (typeof google !== 'undefined' && google.maps && google.maps.places) {
        // Google Maps est chargé, initialiser l'autocomplétion
        setTimeout(() => {
          this.fixAutocompletezIndex();
        }, 100);
      } else {
        // Réessayer dans 100ms
        setTimeout(checkGoogleMaps, 100);
      }
    };
    
    checkGoogleMaps();
  }

  ngOnDestroy(): void {
    this.destroyAutocomplete();
    // Nettoyer les listeners d'autocomplétion
    if (this.autocompleteDepart) {
      google.maps.event.clearInstanceListeners(this.autocompleteDepart);
    }
    if (this.autocompleteArrive) {
      google.maps.event.clearInstanceListeners(this.autocompleteArrive);
    }
  }

  private createItineraireForm(): FormGroup {
    return this.formBuilder.group({
      // Champ de période de dates
      dateRange: [null, Validators.required],
      activite: ['', Validators.required],
      observation: [''],
      // Champs existants
      type: ['COORDONNEE', Validators.required],
      depart: [''],
      arrive: [''],
      departL: [''],
      arriveL: [''],
      distance: ['']
    });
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

  private loadInitialData(): void {
    if (this.initialData.length > 0) {
      this.itineraires = [...this.initialData];
      
      // Charger les données initiales dans le formulaire si disponibles
      const firstItem = this.initialData[0];
      if (firstItem.date || firstItem.activite || firstItem.observation) {
        // Si vous avez des dates de début et fin séparées, reconstituer la période
        let dateRange = null;
        if (firstItem.date) {
          // Supposons que vous stockez les dates sous forme "2024-01-01,2024-01-31"
          const dates = firstItem.date.split(',');
          if (dates.length === 2) {
            dateRange = [new Date(dates[0]), new Date(dates[1])];
          } else {
            // Si une seule date, utiliser comme début et fin
            const singleDate = new Date(firstItem.date);
            dateRange = [singleDate, singleDate];
          }
        }
        
        this.itineraireForm.patchValue({
          dateRange: dateRange,
          activite: firstItem.activite || '',
          observation: firstItem.observation || ''
        });
        
        this.selectedDateRange = dateRange || [];
      }
      
      this.updateMapData();
      this.onCalcul();
    }
  }

  onMapInitialized(map: google.maps.Map): void {
    console.log('Carte initialisée');
    // La carte est initialisée, maintenant on peut être sûr que Google Maps est chargé
    setTimeout(() => {
      this.initializeAutocomplete();
    }, 500);
  }

  private destroyAutocomplete(): void {
    if (this.autocompleteDepart) {
      google.maps.event.clearInstanceListeners(this.autocompleteDepart);
      this.autocompleteDepart = null;
    }
    if (this.autocompleteArrive) {
      google.maps.event.clearInstanceListeners(this.autocompleteArrive);
      this.autocompleteArrive = null;
    }
    if (this.autocompleteDepartLibelle) {
      google.maps.event.clearInstanceListeners(this.autocompleteDepartLibelle);
      this.autocompleteDepartLibelle = null;
    }
    if (this.autocompleteArriveLibelle) {
      google.maps.event.clearInstanceListeners(this.autocompleteArriveLibelle);
      this.autocompleteArriveLibelle = null;
    }
  }

  private initializeAutocomplete(): void {
    // Vérifier si Google Maps API est disponible
    if (typeof google === 'undefined' || !google.maps || !google.maps.places) {
      console.warn('Google Maps Places API non encore disponible');
      return;
    }

    const currentType = this.itineraireForm.get('type')?.value;

    if (currentType === 'COORDONNEE') {
      // Autocomplétion pour les champs de coordonnées
      if (this.departInput && this.arriveInput) {
        this.setupCoordinateAutocomplete();
      } else {
        console.warn('Éléments departInput ou arriveInput non trouvés');
      }
    }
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
          console.log('Place sélectionné (départ):', place);
          if (place.geometry && place.geometry.location) {
            this.currentDepartCoords = {
              lat: place.geometry.location.lat(),
              lng: place.geometry.location.lng()
            };
            this.itineraireForm.patchValue({
              depart: place.formatted_address || place.name
            });
          }
        });
      });

      // Autocomplétion pour l'arrivée (coordonnées)
      this.autocompleteArrive = new google.maps.places.Autocomplete(
        this.arriveInput.nativeElement,
        { 
          types: ['geocode'],
          fields: ['formatted_address', 'geometry', 'name']
        }
      );

      this.autocompleteArrive.addListener('place_changed', () => {
        this.ngZone.run(() => {
          const place = this.autocompleteArrive.getPlace();
          console.log('Place sélectionné (arrivée):', place);
          if (place.geometry && place.geometry.location) {
            this.currentArriveCoords = {
              lat: place.geometry.location.lat(),
              lng: place.geometry.location.lng()
            };
            this.itineraireForm.patchValue({
              arrive: place.formatted_address || place.name
            });
          }
        });
      });

      console.log('Autocomplétion coordonnées configurée avec succès');
    } catch (error) {
      console.error('Erreur lors de la configuration autocomplétion coordonnées:', error);
    }
  }

  onTypeChange(): void {
    // Conserver les valeurs des nouveaux champs
    const currentDate = this.itineraireForm.get('date')?.value;
    const currentActivite = this.itineraireForm.get('activite')?.value;
    const currentObservation = this.itineraireForm.get('observation')?.value;
    const currentType = this.itineraireForm.get('type')?.value;
    
    this.itineraireForm.patchValue({
      depart: '',
      arrive: '',
      departL: '',
      arriveL: '',
      distance: '',
      // Conserver les valeurs existantes
      date: currentDate,
      activite: currentActivite,
      observation: currentObservation,
      type: currentType
    });
    
    this.currentDepartCoords = null;
    this.currentArriveCoords = null;
    
    // Détruire les anciens autocomplete
    this.destroyAutocomplete();
    
    // Réinitialiser l'autocomplétion pour le nouveau type
    setTimeout(() => {
      this.initializeAutocomplete();
    }, 100);
  }

  onAddItineraire(): void {
    // Validation des champs obligatoires généraux
    const dateRange = this.itineraireForm.get('dateRange')?.value;
    const activite = this.itineraireForm.get('activite')?.value;
    
    if (!dateRange || !Array.isArray(dateRange) || dateRange.length !== 2) {
      Swal.fire('Attention !', 'Veuillez sélectionner une période de dates', 'warning');
      return;
    }
    
    if (!activite) {
      Swal.fire('Attention !', 'Veuillez remplir l\'activité menée', 'warning');
      return;
    }
    
    const type = this.itineraireForm.get('type')?.value;
    
    if (type === 'COORDONNEE') {
      this.addCoordinateItinerary();
    } else {
      this.addLabelItinerary();
    }
  }
  private addCoordinateItinerary(): void {
    if (!this.currentDepartCoords || !this.currentArriveCoords) {
      Swal.fire('Attention !', 'Veuillez sélectionner les lieux de départ et d\'arrivée', 'warning');
      return;
    }

    // Vérifier si les services Google Maps sont disponibles
    if (!this.distanceMatrixService) {
      if (typeof google !== 'undefined' && google.maps) {
        this.distanceMatrixService = new google.maps.DistanceMatrixService();
      } else {
        Swal.fire('Erreur !', 'Service Google Maps non disponible', 'error');
        return;
      }
    }

    // Vérifier les doublons
    const isDuplicate = this.mapData.some(item => 
      item.origins.lat === this.currentDepartCoords!.lat &&
      item.origins.lng === this.currentDepartCoords!.lng &&
      item.destinations.lat === this.currentArriveCoords!.lat &&
      item.destinations.lng === this.currentArriveCoords!.lng
    );

    if (isDuplicate) {
      Swal.fire('Attention !', 'Cet itinéraire a déjà été saisi !', 'warning');
      this.resetItineraryFields();
      return;
    }

    // Calculer la distance avec l'API Google
    this.distanceMatrixService.getDistanceMatrix({
      origins: [this.currentDepartCoords],
      destinations: [this.currentArriveCoords],
      travelMode: google.maps.TravelMode.DRIVING,
      unitSystem: google.maps.UnitSystem.METRIC
    }, (response, status) => {
      if (status === 'OK' && response?.rows[0]?.elements[0]?.status === 'OK') {
        const distance = Math.round(response.rows[0].elements[0].distance!.value / 1000);
        this.addItineraryToList(distance);
      } else {
        Swal.fire('Attention !', 'Impossible de calculer la distance pour cet itinéraire', 'warning');
      }
    });
  }

  private addLabelItinerary(): void {
    const departL = this.itineraireForm.get('departL')?.value;
    const arriveL = this.itineraireForm.get('arriveL')?.value;
    const distance = this.itineraireForm.get('distance')?.value;

    if (!departL || !arriveL || !distance) {
      Swal.fire('Attention !', 'Veuillez remplir tous les champs obligatoires pour l\'itinéraire', 'warning');
      return;
    }

    // Si les coordonnées ont été récupérées via l'autocomplétion, les utiliser
    // Sinon utiliser des coordonnées par défaut
    if (!this.currentDepartCoords) {
      this.currentDepartCoords = { lat: 0, lng: 0 };
    }
    if (!this.currentArriveCoords) {
      this.currentArriveCoords = { lat: 0, lng: 0 };
    }
    
    this.addItineraryToList(Number(distance));
  }

  private addItineraryToList(distance: number): void {
    // Vérifier la continuité des itinéraires
    if (!this.validateItineraryContinuity()) {
      return;
    }

    const type = this.itineraireForm.get('type')?.value;
    const dateRange = this.itineraireForm.get('dateRange')?.value;
    const activite = this.itineraireForm.get('activite')?.value;
    const observation = this.itineraireForm.get('observation')?.value;
    
    // Créer une chaîne de dates pour le stockage
    const dateString = dateRange && dateRange.length === 2 ? 
      `${dateRange[0].toISOString().split('T')[0]},${dateRange[1].toISOString().split('T')[0]}` : 
      '';
    
    const newItinerary: ItineraryData = {
      uuid: null,
      id: null,
      index: this.index++,
      type: type,
      departLat: this.currentDepartCoords!.lat,
      departLng: this.currentDepartCoords!.lng,
      arriveLat: this.currentArriveCoords!.lat,
      arriveLng: this.currentArriveCoords!.lng,
      depart: type === 'COORDONNEE' ? 
        this.itineraireForm.get('depart')?.value : 
        this.itineraireForm.get('departL')?.value,
      arrive: type === 'COORDONNEE' ? 
        this.itineraireForm.get('arrive')?.value : 
        this.itineraireForm.get('arriveL')?.value,
      distance: distance,
      date: dateString,
      activite: activite,
      observation: observation
    };

    this.itineraires.push(newItinerary);
    this.updateMapData();
    this.resetItineraryFields();
    this.onCalcul();
    this.emitChange();
  }

  private validateItineraryContinuity(): boolean {
    if (this.itineraires.length === 0) {
      return true; // Premier itinéraire
    }

    const lastItinerary = this.itineraires[this.itineraires.length - 1];
    const type = this.itineraireForm.get('type')?.value;

    // Vérifier la compatibilité des types
    if (this.hasTypeCompatibilityIssue(lastItinerary.type, type)) {
      return true; // Autoriser le mélange de types
    }

    // Vérifier la continuité géographique pour les coordonnées
    if (type === 'COORDONNEE' && lastItinerary.type === 'COORDONNEE') {
      const isConnected = Math.abs(lastItinerary.arriveLat - this.currentDepartCoords!.lat) < 0.001 &&
        Math.abs(lastItinerary.arriveLng - this.currentDepartCoords!.lng) < 0.001;
      
      if (!isConnected) {
        Swal.fire(
          'Attention !',
          'Vous devriez saisir l\'adresse d\'arrivée du précédent itinéraire comme nouveau point de départ!',
          'warning'
        );
        return false;
      }
    }

    return true;
  }

  private hasTypeCompatibilityIssue(lastType: string, currentType: string): boolean {
    return (lastType === 'COORDONNEE' && currentType === 'LIBELLE') ||
           (lastType === 'LIBELLE' && currentType === 'COORDONNEE') ||
           (lastType === 'LIBELLE' && currentType === 'LIBELLE');
  }

  private updateMapData(): void {
    this.mapData = this.itineraires.map(itinerary => ({
      index: itinerary.index,
      origins: { lat: itinerary.departLat, lng: itinerary.departLng },
      destinations: { lat: itinerary.arriveLat, lng: itinerary.arriveLng },
      lieuDepart: itinerary.depart,
      lieuArrive: itinerary.arrive,
      distance: itinerary.distance
    }));

    this.updateMapVisualization();
  }

  private updateMapVisualization(): void {
    this.markers = [];
    this.directions = [];

    if (this.itineraires.length === 0) return;

    // Créer les marqueurs et directions
    this.itineraires.forEach((itinerary, index) => {
      if (itinerary.type === 'COORDONNEE') {
        // Marqueur de départ
        if (index === 0) {
          this.markers.push({
            position: { lat: itinerary.departLat, lng: itinerary.departLng },
            title: `Départ: ${itinerary.depart}`,
            options: { 
              icon: {
                url: 'https://maps.google.com/mapfiles/ms/icons/green-dot.png'
              }
            }
          });
        }

        // Marqueur d'arrivée
        this.markers.push({
          position: { lat: itinerary.arriveLat, lng: itinerary.arriveLng },
          title: `Arrivée: ${itinerary.arrive}`,
          options: { 
            icon: {
              url: index === this.itineraires.length - 1 ? 
                'https://maps.google.com/mapfiles/ms/icons/red-dot.png' :
                'https://maps.google.com/mapfiles/ms/icons/blue-dot.png'
            }
          }
        });

        // Calculer la direction
        this.calculateDirection(itinerary, index);
      }
    });

    // Ajuster la vue de la carte
    this.adjustMapView();
  }

  private calculateDirection(itinerary: ItineraryData, index: number): void {
    // Vérifier si le service de directions est disponible
    if (!this.directionsService) {
      if (typeof google !== 'undefined' && google.maps) {
        this.directionsService = new google.maps.DirectionsService();
      } else {
        console.warn('Service de directions Google Maps non disponible');
        return;
      }
    }

    this.directionsService.route({
      origin: { lat: itinerary.departLat, lng: itinerary.departLng },
      destination: { lat: itinerary.arriveLat, lng: itinerary.arriveLng },
      travelMode: google.maps.TravelMode.DRIVING
    }, (result, status) => {
      if (status === 'OK' && result) {
        this.directions.push({
          result: result,
          options: {
            polylineOptions: {
              strokeColor: this.getRouteColor(index),
              strokeWeight: 4,
              strokeOpacity: 0.8
            },
            suppressMarkers: true
          }
        });
      }
    });
  }

  private getRouteColor(index: number): string {
    const colors = ['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF'];
    return colors[index % colors.length];
  }

  private adjustMapView(): void {
    if (this.itineraires.length === 0) return;

    // Vérifier si Google Maps est disponible
    if (typeof google === 'undefined' || !google.maps) {
      console.warn('Google Maps non disponible pour ajuster la vue');
      return;
    }

    const bounds = new google.maps.LatLngBounds();
    
    this.itineraires.forEach(itinerary => {
      if (itinerary.type === 'COORDONNEE') {
        bounds.extend({ lat: itinerary.departLat, lng: itinerary.departLng });
        bounds.extend({ lat: itinerary.arriveLat, lng: itinerary.arriveLng });
      }
    });

    if (this.map && this.map.googleMap) {
      this.map.googleMap.fitBounds(bounds);
    }
  }

  onDeleteItineraire(index: number): void {
    this.itineraires.splice(index, 1);
    this.updateMapData();
    this.onCalcul();
    this.emitChange();
  }

  onCalcul(): void {
    this.totalDistance = this.itineraires.reduce((sum, item) => sum + item.distance, 0);
    const majorationAmount = (this.totalDistance * this.majoration) / 100;
    this.totalDistanceWithMajoration = this.totalDistance + majorationAmount;
    this.emitChange();
  }

  private resetItineraryFields(): void {
    // Conserver les valeurs générales du formulaire
    const currentDateRange = this.itineraireForm.get('dateRange')?.value;
    const currentActivite = this.itineraireForm.get('activite')?.value;
    const currentObservation = this.itineraireForm.get('observation')?.value;
    const currentType = this.itineraireForm.get('type')?.value;
    
    // Réinitialiser seulement les champs d'itinéraire
    this.itineraireForm.patchValue({
      depart: '',
      arrive: '',
      departL: '',
      arriveL: '',
      distance: '',
      // Conserver les valeurs importantes
      dateRange: currentDateRange,
      activite: currentActivite,
      observation: currentObservation,
      type: currentType
    });
    
    this.currentDepartCoords = null;
    this.currentArriveCoords = null;
  }

  private emitChange(): void {
    const dateRange = this.getFormattedDateRange();
    
    const formData: FormData = {
      itineraries: this.itineraires,
      totalDistance: this.totalDistance,
      majoration: this.majoration,
      totalDistanceWithMajoration: this.totalDistanceWithMajoration,
      debut: dateRange.debut,
      fin: dateRange.fin,
      activite: this.itineraireForm.get('activite')?.value || '',
      observation: this.itineraireForm.get('observation')?.value || ''
    };
    
    this.itinerariesChange.emit(formData);
  }

  // Méthode pour corriger le z-index des suggestions d'autocomplétion
  private fixAutocompletezIndex(): void {
    setTimeout(() => {
      const pacContainers = document.querySelectorAll('.pac-container');
      pacContainers.forEach(container => {
        (container as HTMLElement).style.zIndex = '999999';
      });
    }, 100);
  }

  // Méthodes publiques pour l'API du composant
  getItineraries(): ItineraryData[] {
    return this.itineraires;
  }

  getTotalDistance(): number {
    return this.totalDistance;
  }

  getTotalDistanceWithMajoration(): number {
    return this.totalDistanceWithMajoration;
  }

  getFormData(): FormData {
    const dateRange = this.getFormattedDateRange();
    
    return {
      itineraries: this.itineraires,
      totalDistance: this.totalDistance,
      majoration: this.majoration,
      totalDistanceWithMajoration: this.totalDistanceWithMajoration,
      debut: dateRange.debut,
      fin: dateRange.fin,
      activite: this.itineraireForm.get('activite')?.value || '',
      observation: this.itineraireForm.get('observation')?.value || ''
    };
  }

  clearAll(): void {
    this.itineraires = [];
    this.mapData = [];
    this.markers = [];
    this.directions = [];
    this.totalDistance = 0;
    this.totalDistanceWithMajoration = 0;
    this.majoration = 0;
    this.selectedDateRange = [];
    this.itineraireForm.reset();
    this.itineraireForm.patchValue({ type: 'COORDONNEE' });
    this.currentDepartCoords = null;
    this.currentArriveCoords = null;
    this.emitChange();
  }

  __test() {
    $('.pac-container').css("z-index", "999999")
  }
  // Nouvelle méthode pour gérer le changement de période
  onDateRangeChange(dateRange: Date[]): void {
    this.selectedDateRange = dateRange || [];
    
    // Mettre à jour le formulaire
    this.itineraireForm.patchValue({
      dateRange: dateRange
    });
    
    // Émettre les changements
    this.emitChange();
  }

  // Méthode pour obtenir les dates formatées
  getFormattedDateRange(): { debut: string, fin: string } {
    if (this.selectedDateRange.length === 2) {
      return {
        debut: this.selectedDateRange[0].toISOString().split('T')[0],
        fin: this.selectedDateRange[1].toISOString().split('T')[0]
      };
    }
    return { debut: '', fin: '' };
  }

  // Méthode pour obtenir la période sous forme de texte
  getDateRangeText(): string {
    if (this.selectedDateRange.length === 2) {
      const debut = this.selectedDateRange[0].toLocaleDateString('fr-FR');
      const fin = this.selectedDateRange[1].toLocaleDateString('fr-FR');
      return `${debut} - ${fin}`;
    }
    return '';
  }
}