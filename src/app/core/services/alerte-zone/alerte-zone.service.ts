import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { environment } from '@env/environment';
import { HttpClient } from '@angular/common/http';
import { AlerteZone, AlerteZoneDashboard, AlerteZoneFilters, AlerteZoneStatistiques } from '@core/models/alerte-zone/alerte-zone';

@Injectable({
    providedIn: 'root'
})
export class AlerteZoneService {
    file: any;
    uuid: any;
    alerteZone: AlerteZone;
    public edit: boolean = false;
    private namespace = "extra/alerte-zone";
    private url = "secure/extra/alerte-zone";
    private urlBase = environment.publicUrl;

    constructor(
        private api: ApiService,
        private http: HttpClient
    ) {
    }

    setAlerteZone(alerteZone: AlerteZone) {
        this.alerteZone = alerteZone;
    }

    getAlerteZone(): AlerteZone {
        return this.alerteZone;
    }

    setFile(file) {
        this.file = file;
    }

    getFile() {
        return this.file;
    }

    /**
     * Récupération des données de filtrage (zones, entreprises, etc.)
     */
    getFilterData(): Observable<any> {
        return this.api._get(`${this.url}/filter-data`).pipe(
            map((response: any) => response),
            catchError((error: any) => throwError(error))
        );
    }

    /**
     * Création ou mise à jour d'une alerte
     */
    add(data: FormData): Observable<any> {
        const form = JSON.parse(data.get('data').toString());
        if (!navigator.onLine) {
            NoInternetHelper.internet();
            return Observable.create(obs => {
                obs.next();
                obs.complete();
            });
        }
        if (form.uuid) {
            return this.update(data);
        } else {
            return this.create(data);
        }
    }

    /**
     * Création d'une nouvelle alerte
     */
    create(data: FormData): Observable<any> {
        return this.api._post(`${this.url}/new`, data).pipe(
            map((response: any) => response),
            catchError((error: any) => throwError(error))
        );
    }

    /**
     * Mise à jour d'une alerte existante
     */
    update(data: FormData): Observable<any> {
        const uuid = JSON.parse(data.get('data').toString()).uuid;
        return this.api._post(`${this.url}/${uuid}/edit`, data).pipe(
            map((response: any) => response),
            catchError((error: any) => throwError(error))
        );
    }

    /**
     * Liste des alertes avec filtres
     */
    index(filters?: AlerteZoneFilters): Observable<AlerteZone[]> {
        if (!navigator.onLine) {
            NoInternetHelper.internet();
            return Observable.create(obs => {
                obs.next();
                obs.complete();
            });
        }

        const params = {
            zoneUuid: filters?.zoneUuid || null,
            entrepriseUuid: filters?.entrepriseUuid || null,
            niveauGravite: filters?.niveauGravite || null,
            etat: filters?.etat || null,
            dateDebut: filters?.dateDebut || null,
            dateFin: filters?.dateFin || null,
            limit: filters?.limit || 50
        };

        return this.api._get(`${this.url}/`, params).pipe(
            map((response: any) => response),
            catchError((error: any) => throwError(error))
        );
    }

    /**
     * Détails d'une alerte
     */
    show(uuid: string): Observable<AlerteZone> {
        if (!navigator.onLine) {
            NoInternetHelper.internet();
            return Observable.create(obs => {
                obs.next();
                obs.complete();
            });
        }

        return this.api._get(`${this.url}/show`, { uuid: uuid }).pipe(
            map((response: any) => response),
            catchError((error: any) => throwError(error))
        );
    }

    /**
     * Suppression d'une alerte
     */
    delete(uuid: string): Observable<any> {
        if (!navigator.onLine) {
            NoInternetHelper.internet();
            return Observable.create(obs => {
                obs.next();
                obs.complete();
            });
        }

        return this.api._delete(`${this.url}/${uuid}/delete`).pipe(
            map((response: any) => response),
            catchError((error: any) => throwError(error))
        );
    }

    /**
     * Alertes actives (en cours et en attente)
     */
    getAlertesActives(): Observable<AlerteZone[]> {
        if (!navigator.onLine) {
            NoInternetHelper.internet();
            return Observable.create(obs => {
                obs.next();
                obs.complete();
            });
        }

        return this.api._get(`${this.url}/actives`).pipe(
            map((response: any) => response),
            catchError((error: any) => throwError(error))
        );
    }

    /**
     * Alertes d'urgence (grave et critique)
     */
    getAlertesUrgences(): Observable<AlerteZone[]> {
        if (!navigator.onLine) {
            NoInternetHelper.internet();
            return Observable.create(obs => {
                obs.next();
                obs.complete();
            });
        }

        return this.api._get(`${this.url}/urgences`).pipe(
            map((response: any) => response),
            catchError((error: any) => throwError(error))
        );
    }

    /**
     * Tableau de bord des alertes
     */
    getDashboard(): Observable<AlerteZoneDashboard> {
        if (!navigator.onLine) {
            NoInternetHelper.internet();
            return Observable.create(obs => {
                obs.next();
                obs.complete();
            });
        }

        return this.api._get(`${this.url}/dashboard`).pipe(
            map((response: any) => response.data),
            catchError((error: any) => throwError(error))
        );
    }

    /**
     * Statistiques des alertes
     */
    getStatistiques(periode: string = 'mois'): Observable<AlerteZoneStatistiques> {
        if (!navigator.onLine) {
            NoInternetHelper.internet();
            return Observable.create(obs => {
                obs.next();
                obs.complete();
            });
        }

        return this.api._get(`${this.url}/statistiques`, { periode: periode }).pipe(
            map((response: any) => response),
            catchError((error: any) => throwError(error))
        );
    }

    /**
     * Données pour la carte interactive
     */
    getMarkersCarte(): Observable<any[]> {
        if (!navigator.onLine) {
            NoInternetHelper.internet();
            return Observable.create(obs => {
                obs.next();
                obs.complete();
            });
        }

        return this.api._get(`${this.url}/carte`).pipe(
            map((response: any) => response.data),
            catchError((error: any) => throwError(error))
        );
    }

    /**
     * Validation d'une alerte
     */
    valider(uuid: string): Observable<any> {
        if (!navigator.onLine) {
            NoInternetHelper.internet();
            return Observable.create(obs => {
                obs.next();
                obs.complete();
            });
        }

        const data = { uuid: uuid };
        return this.api._post(`${this.url}/validate`, data).pipe(
            map((response: any) => response),
            catchError((error: any) => throwError(error))
        );
    }

    /**
     * Marquer une alerte en attente
     */
    marquerEnAttente(uuid: string): Observable<any> {
        if (!navigator.onLine) {
            NoInternetHelper.internet();
            return Observable.create(obs => {
                obs.next();
                obs.complete();
            });
        }

        const data = { uuid: uuid };
        return this.api._post(`${this.url}/marquer-en-attente`, data).pipe(
            map((response: any) => response),
            catchError((error: any) => throwError(error))
        );
    }

    /**
     * Marquer une alerte en cours
     */
    marquerEnCours(uuid: string): Observable<any> {
        if (!navigator.onLine) {
            NoInternetHelper.internet();
            return Observable.create(obs => {
                obs.next();
                obs.complete();
            });
        }

        const data = { uuid: uuid };
        return this.api._post(`${this.url}/marquer-en-cours`, data).pipe(
            map((response: any) => response),
            catchError((error: any) => throwError(error))
        );
    }

    /**
     * Traiter une alerte
     */
    traiter(uuid: string, noteTraitement?: string): Observable<any> {
        if (!navigator.onLine) {
            NoInternetHelper.internet();
            return Observable.create(obs => {
                obs.next();
                obs.complete();
            });
        }

        const data = {
            uuid: uuid,
            note_traitement: noteTraitement
        };
        return this.api._post(`${this.url}/traiter`, data).pipe(
            map((response: any) => response),
            catchError((error: any) => throwError(error))
        );
    }

    /**
     * Escalader une alerte
     */
    escalader(uuid: string, motifEscalade?: string): Observable<any> {
        if (!navigator.onLine) {
            NoInternetHelper.internet();
            return Observable.create(obs => {
                obs.next();
                obs.complete();
            });
        }

        const data = {
            uuid: uuid,
            motif_escalade: motifEscalade
        };
        return this.api._post(`${this.url}/escalader`, data).pipe(
            map((response: any) => response),
            catchError((error: any) => throwError(error))
        );
    }

    /**
     * Rejeter une alerte
     */
    rejeter(uuid: string, motif: string): Observable<any> {
        if (!navigator.onLine) {
            NoInternetHelper.internet();
            return Observable.create(obs => {
                obs.next();
                obs.complete();
            });
        }

        const data = {
            uuid: uuid,
            motif: motif
        };
        return this.api._post(`${this.url}/rejeter`, data).pipe(
            map((response: any) => response),
            catchError((error: any) => throwError(error))
        );
    }

    /**
     * Validation d'une alerte
     */
    assignToAgent(data: any): Observable<any> {
        if (!navigator.onLine) {
            NoInternetHelper.internet();
            return Observable.create(obs => {
                obs.next();
                obs.complete();
            });
        }

        return this.api._post(`${this.url}/assign`, data).pipe(
            map((response: any) => response),
            catchError((error: any) => throwError(error))
        );
    }

    /**
     * Export des alertes
     */
    export(userKey: string, filters?: AlerteZoneFilters): void {
        if (!navigator.onLine) {
            NoInternetHelper.internet();
            return;
        }

        let url = `export/extra/alerte-zone/${userKey}`;

        if (filters && filters !== undefined) {
            const filterParams = [
                filters.zoneUuid || 'null',
                filters.entrepriseUuid || 'null',
                filters.niveauGravite || 'null',
                filters.etat || 'null',
                filters.dateDebut || 'null',
                filters.dateFin || 'null',
                filters.limit || '50'
            ];
            url += '/' + filterParams.join('/');
        } else {
            url += '/null/null/null/null/null/null/50';
        }

        window.open(`${this.urlBase}/${url}`);
    }

    /**
     * Impression des alertes
     */
    printer(type: string, userKey: string, data?: any): void {
        if (!navigator.onLine) {
            NoInternetHelper.internet();
            return;
        }

        let url = `printer/${this.namespace}/${userKey}`;

        if (type === 'LISTE') {
            if (data && data !== undefined) {
                for (const k in data) {
                    if (data.hasOwnProperty(k)) {
                        if (k !== 'uuid') {
                            url += '/' + data[k];
                        }
                    }
                }
            } else {
                url += '/ALERTE/null/null/null/null/null/null/50';
            }
        }

        if (type === 'SHOW') {
            url = (data) ? url + '/' + data : url;
        }

        if (type === 'DASHBOARD') {
            url += '/DASHBOARD';
        }

        if (type === 'CARTE') {
            url += '/CARTE';
        }

        console.log('PRINTER URL:', url);
        window.open(`${this.urlBase}/${url}`, '_blank');
    }

    /**
     * Notification temps réel (WebSocket ou polling)
     */
    getNotificationsTempsReel(): Observable<any> {
        if (!navigator.onLine) {
            NoInternetHelper.internet();
            return Observable.create(obs => {
                obs.next();
                obs.complete();
            });
        }

        // Simulation avec polling toutes les 30 secondes
        return new Observable(observer => {
            const interval = setInterval(() => {
                this.getAlertesActives().subscribe(
                    alertes => {
                        const alertesCritiques = alertes.filter(a =>
                            a.niveau_gravite === 'Critique' && a.etat === 'En cours'
                        );
                        if (alertesCritiques.length > 0) {
                            observer.next({
                                type: 'ALERTE_CRITIQUE',
                                data: alertesCritiques,
                                timestamp: new Date()
                            });
                        }
                    },
                    error => observer.error(error)
                );
            }, 30000); // 30 secondes

            return () => clearInterval(interval);
        });
    }

    /**
     * Gestion des fichiers/photos d'alertes
     */
    getPhotos(uuid: string, limit: boolean = true): Observable<any> {
        return this.http.get(`${this.urlBase}/insecure/extra/alerte-zone/${uuid}/photos/list?limit=${limit}`).pipe(
            map((response: any) => response),
            catchError((error: any) => throwError(error))
        );
    }

    deleteFile(uuid: string): Observable<any> {
        return this.http.post(`${this.urlBase}/file/${uuid}/delete`, null).pipe(
            map((response: any) => response),
            catchError((error: any) => throwError(error))
        );
    }

    deletePhotos(uuid: string): Observable<any> {
        if (!navigator.onLine) {
            NoInternetHelper.internet();
            return Observable.create(obs => {
                obs.next();
                obs.complete();
            });
        }

        return this.api._delete(`${this.url}/${uuid}/photos/delete`).pipe(
            map((response: any) => response),
            catchError((error: any) => throwError(error))
        );
    }

    /**
     * Méthodes utilitaires pour l'état local
     */
    setEdit(edit: boolean) {
        this.edit = edit;
    }

    getEdit(): boolean {
        return this.edit;
    }

    resetState() {
        this.alerteZone = null;
        this.file = null;
        this.uuid = null;
        this.edit = false;
    }

    /**
     * Validation côté client
     */
    validateAlerteData(data: any): { valid: boolean, errors: string[] } {
        const errors: string[] = [];

        if (!data.libelle || data.libelle.trim() === '') {
            errors.push('Le libellé est requis');
        }

        if (!data.niveau_gravite) {
            errors.push('Le niveau de gravité est requis');
        }

        const niveauxValides = ['Mineur', 'Modéré', 'Grave', 'Critique'];
        if (data.niveau_gravite && !niveauxValides.includes(data.niveau_gravite)) {
            errors.push('Niveau de gravité invalide');
        }

        const etatsValides = ['En cours', 'En attente', 'Traité'];
        if (data.etat && !etatsValides.includes(data.etat)) {
            errors.push('État invalide');
        }

        if (data.lat && (data.lat < -90 || data.lat > 90)) {
            errors.push('Latitude invalide');
        }

        if (data.lng && (data.lng < -180 || data.lng > 180)) {
            errors.push('Longitude invalide');
        }

        return {
            valid: errors.length === 0,
            errors: errors
        };
    }

    /**
     * Formatage des données pour l'affichage
     */
    formatAlerte(alerte: AlerteZone): any {
        return {
            ...alerte,
            niveau_gravite_display: this.getNiveauGraviteDisplay(alerte.niveau_gravite),
            etat_display: this.getEtatDisplay(alerte.etat),
            date_creation_display: this.formatDate(alerte.createdAt),
            coordonnees_display: `${alerte.lat}, ${alerte.lng}`
        };
    }

    private getNiveauGraviteDisplay(niveau: string): { label: string, color: string, icon: string } {
        const niveaux = {
            'Mineur': { label: 'Mineur', color: '#28a745', icon: 'info' },
            'Modéré': { label: 'Modéré', color: '#ffc107', icon: 'warning' },
            'Grave': { label: 'Grave', color: '#fd7e14', icon: 'error' },
            'Critique': { label: 'Critique', color: '#dc3545', icon: 'crisis_alert' }
        };
        return niveaux[niveau] || niveaux['Mineur'];
    }

    private getEtatDisplay(etat: string): { label: string, color: string } {
        const etats = {
            'En cours': { label: 'En cours', color: '#007bff' },
            'En attente': { label: 'En attente', color: '#6c757d' },
            'Traité': { label: 'Traité', color: '#28a745' }
        };
        return etats[etat] || etats['En attente'];
    }

    private formatDate(dateString: string): string {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('fr-FR') + ' à ' + date.toLocaleTimeString('fr-FR');
    }

    downloadApk(): Observable<any> {
        if (!navigator.onLine) {
            NoInternetHelper.internet();
            return Observable.create(obs => {
                obs.next();
                obs.complete();
            });
        }

        return this.api._get(`${this.url}/download/app`).pipe(
            map((response: any) => response),
            catchError((error: any) => throwError(error))
        );
    }
}