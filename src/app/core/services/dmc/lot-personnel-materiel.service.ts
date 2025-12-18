import { Injectable } from '@angular/core';
import { ApiService } from '../extra/api.service';
import { LotPersonnelMateriel } from '@core/models/dmc/lot-personnel-materiel';

@Injectable({
  providedIn: 'root'
})
export class LotPersonnelMaterielService {
  lotPersonnelMateriel: LotPersonnelMateriel;
  public type: string = "";
  private url: string = "secure/dmc/marche/lot";
  public edit: boolean = false;

  constructor(private api: ApiService) {
  }

  seLotPersonnelMateriel(lotPersonnelMateriel: LotPersonnelMateriel) {
    this.lotPersonnelMateriel = lotPersonnelMateriel;
  }

  getLotPersonnelMateriel(): LotPersonnelMateriel {
    return this.lotPersonnelMateriel;
  }
}