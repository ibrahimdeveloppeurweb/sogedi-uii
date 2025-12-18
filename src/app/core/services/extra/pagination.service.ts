import { Injectable } from '@angular/core';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root',
})
export class PaginationService {
  direction: any = 'asc';
  
  constructor(
    private api: ApiService,
  ) {}

  /**
   * Fonction générique de pagination qui sera utilisée par toute l'application
   * pour récupérer des listes paginées.
   * 
   * @param url - L'URL de l'API à interroger.
   * @param params - Paramètres de la requête, y compris page et limit.
   * @returns Observable contenant les données paginées.
   */
  paginate<T>(url: string, params: { [key: string]: any } = {}) {
    const queryParams = Object.keys(params)
      .filter(key => params[key] !== undefined && params[key] !== null) // Filtre les valeurs null/undefined
      .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`) // Encode les paramètres
      .join('&')
    ;
    const queryString = queryParams ? `?${queryParams}` : '';
    return this.api._get(`${url}${queryString}`);
  }

  sort(column: any, dataList: any[]) {
    if (this.direction == 'asc') {
      this.direction = 'desc';
    } else {
      this.direction = 'asc';
    }
    const sortedArray = [...dataList]; // Create a new array
    sortedArray.sort((a, b) => {
      const res = this.compare(a[column], b[column]);
      return this.direction === 'asc' ? res : -res;
    });
    return dataList = sortedArray;
  }

  compare(v1: string | number, v2: string | number) {
    return v1 < v2 ? -1 : v1 > v2 ? 1 : 0;
  }
}