import { Injectable } from '@angular/core';
import {Observable, throwError} from 'rxjs';
import {catchError, map} from 'rxjs/operators';
import { environment } from '@env/environment';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { AttachementGlobal } from '@core/models/projet/attachement-global';

@Injectable({
  providedIn: 'root'
})
export class AttachementGlobalService {
  attachement: AttachementGlobal;
  attachementItineraire: any;
  public uuid = '';
  public edit: boolean = false;
  public editItineraire: boolean = false;
  private namespace = "constat";
  public type: string = "CONSTAT";
  private url = "secure/tiers/constat";
  private urlBase = environment.publicUrl;

  constructor(private api: ApiService) {}

  setAttachementglobal(attachement: AttachementGlobal) {
    this.attachement = attachement;
  }

  getAttachementglobal(): AttachementGlobal {
    return this.attachement;
  }
  setAttachementItineraire(attachementItineraire: any) {
    this.attachementItineraire = attachementItineraire;
  }

  getAttachementItineraire(): any {
    return this.attachementItineraire;
  }
}
