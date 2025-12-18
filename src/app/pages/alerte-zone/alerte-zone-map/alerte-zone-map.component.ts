import { Component, OnInit, ViewChild } from '@angular/core';
import { AlerteZoneService } from '@core/services/alerte-zone/alerte-zone.service';
import { MapInfoWindow, MapMarker } from '@angular/google-maps';
import { FormBuilder, UntypedFormGroup } from '@angular/forms';
import { AlerteZone, AlerteZoneFilters, NiveauGravite } from '@core/models/alerte-zone/alerte-zone';

@Component({
  selector: 'app-alerte-zone-map',
  templateUrl: './alerte-zone-map.component.html',
  styleUrls: ['./alerte-zone-map.component.scss']
})
export class AlerteZoneMapComponent implements OnInit {

  @ViewChild(MapInfoWindow) infoWindow: MapInfoWindow;

  center: google.maps.LatLngLiteral = {lat: 46.85, lng: 2.35}; // Default center
  zoom = 5;
  markerPositions: any[] = [];
  infoWindowContent = '';
  filterForm!: UntypedFormGroup;
  filterCollapsed: boolean = false;
  userLocationAvailable = false;

  niveauxGravite = [
    { label: "Mineur", value: "Mineur" },
    { label: "Modéré", value: "Modéré" },
    { label: "Grave", value: "Grave" },
    { label: "Critique", value: "Critique" }
  ];
  
  etatsAlerte = [
    { label: "En cours", value: "En cours" },
    { label: "En attente", value: "En attente" },
    { label: "Traité", value: "Traité" }
  ];

  zones: any[] = [];
  entreprises: any[] = [];

  private gravityColors: Record<NiveauGravite, string> = {
    'Mineur': 'http://maps.google.com/mapfiles/ms/icons/green-dot.png',
    'Modéré': 'http://maps.google.com/mapfiles/ms/icons/yellow-dot.png',
    'Grave': 'http://maps.google.com/mapfiles/ms/icons/orange-dot.png',
    'Critique': 'http://maps.google.com/mapfiles/ms/icons/red-dot.png'
  };

  constructor(
    private fb: FormBuilder,
    private alerteZoneService: AlerteZoneService
  ) { }

  ngOnInit(): void {
    this.getUserLocation();
    this.initFilterForm();
    this.loadFilterData();
    this.applyFilters();
  }

  getUserLocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        this.center = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        };
        this.zoom = 12;
        this.userLocationAvailable = true;
      }, () => {
        console.log("User location not available.");
      });
    }
  }

  initFilterForm() {
    this.filterForm = this.fb.group({
      zoneUuid: [null],
      entrepriseUuid: [null],
      niveauGravite: [null],
      etat: [null],
      dateDebut: [null],
      dateFin: [null],
    });
  }

  loadFilterData() {
    this.alerteZoneService.getFilterData().subscribe(data => {
      this.zones = data.zones;
      this.entreprises = data.entreprises;
    });
  }

  applyFilters() {
    const filters: AlerteZoneFilters = this.filterForm.getRawValue();
    this.alerteZoneService.index(filters).subscribe(alertes => {
      this.markerPositions = alertes.map(alerte => ({
        position: {
          lat: alerte.lat,
          lng: alerte.lng,
        },
        options: {
          title: alerte.libelle,
          icon: this.getMarkerIcon(alerte.niveau_gravite)
        },
        data: alerte
      }));
      if (!this.userLocationAvailable && this.markerPositions.length > 0) {
        this.center = { lat: this.markerPositions[0].position.lat, lng: this.markerPositions[0].position.lng };
        this.zoom = 8;
      }
    });
  }

  getMarkerIcon(gravity: NiveauGravite): string {
    return this.gravityColors[gravity] || 'http://maps.google.com/mapfiles/ms/icons/blue-dot.png';
  }

  onResetFilterForm() {
    this.filterForm.reset();
    this.applyFilters();
  }

  openInfoWindow(marker: MapMarker, alerte: AlerteZone) {
    const date = new Date(alerte.createdAt).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    this.infoWindowContent = `
      <div style="max-width: 300px;">
        <h5 style="margin: 0 0 5px 0;">${alerte.libelle}</h5>
        <p style="margin: 0;"><strong>Gravité:</strong> ${alerte.niveau_gravite}</p>
        <p style="margin: 0;"><strong>État:</strong> ${alerte.etat}</p>
        <p style="margin: 0;"><strong>Zone:</strong> ${alerte.zone?.libelle || 'N/A'}</p>
        <p style="margin: 0;"><strong>Entreprise:</strong> ${alerte.entreprise?.nom || 'N/A'}</p>
        <p style="margin: 0;"><strong>Date:</strong> ${date}</p>
        <p style="margin: 0;"><strong>Description:</strong> ${alerte.description || 'Aucune'}</p>
      </div>
    `;
    this.infoWindow.open(marker);
  }
}
