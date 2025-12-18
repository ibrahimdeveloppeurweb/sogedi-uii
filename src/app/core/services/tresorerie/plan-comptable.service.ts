import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { 
  PlanComptable, 
  PlanComptableResponse, 
  ImportResult, 
  Statistics, 
  PlanComptableFilter 
} from '@core/models/finance/plan-comptable';

@Injectable({
  providedIn: 'root'
})
export class PlanComptableService {
  private readonly API_URL = 'http://localhost:8000/api/plan-comptable';

  constructor(private http: HttpClient) {}

  /**
   * Récupère la liste des comptes avec filtres optionnels
   */
  getComptes(filter?: PlanComptableFilter): Observable<PlanComptableResponse> {
    let params = new HttpParams();
    
    if (filter) {
      if (filter.type) params = params.set('type', filter.type);
      if (filter.classe) params = params.set('classe', filter.classe);
      if (filter.parent) params = params.set('parent', filter.parent);
      if (filter.search) params = params.set('search', filter.search);
      if (filter.hierarchical) params = params.set('hierarchical', 'true');
    }

    return this.http.get<PlanComptableResponse>(this.API_URL, { params });
  }

  /**
   * Récupère un compte par ID
   */
  getCompte(id: number): Observable<PlanComptableResponse> {
    return this.http.get<PlanComptableResponse>(`${this.API_URL}/${id}`);
  }

  /**
   * Crée un nouveau compte
   */
  createCompte(compte: Partial<PlanComptable>): Observable<PlanComptableResponse> {
    return this.http.post<PlanComptableResponse>(this.API_URL, compte);
  }

  /**
   * Met à jour un compte
   */
  updateCompte(id: number, compte: Partial<PlanComptable>): Observable<PlanComptableResponse> {
    return this.http.put<PlanComptableResponse>(`${this.API_URL}/${id}`, compte);
  }

  /**
   * Supprime un compte
   */
  deleteCompte(id: number): Observable<PlanComptableResponse> {
    return this.http.delete<PlanComptableResponse>(`${this.API_URL}/${id}`);
  }

  /**
   * Désactive un compte
   */
  deactivateCompte(id: number): Observable<PlanComptableResponse> {
    return this.http.put<PlanComptableResponse>(`${this.API_URL}/${id}/deactivate`, {});
  }

  /**
   * Importe un fichier CSV
   */
  importFile(file: File, replaceExisting: boolean = false): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('replace_existing', replaceExisting.toString());

    return this.http.post(`${this.API_URL}/import`, formData);
  }

  /**
   * Exporte le plan comptable en CSV
   */
  exportCSV(): Observable<Blob> {
    return this.http.get(`${this.API_URL}/export`, {
      responseType: 'blob'
    });
  }

  /**
   * Récupère les statistiques
   */
  getStatistics(): Observable<{ success: boolean; data: Statistics }> {
    return this.http.get<{ success: boolean; data: Statistics }>(`${this.API_URL}/statistics`);
  }

  /**
   * Valide le format du code selon les règles OHADA
   */
  validateCode(code: string): { valid: boolean; message?: string } {
    if (!code || code.length === 0) {
      return { valid: false, message: 'Le code est obligatoire' };
    }

    if (!/^\d+$/.test(code)) {
      return { valid: false, message: 'Le code doit contenir uniquement des chiffres' };
    }

    if (code.length > 10) {
      return { valid: false, message: 'Le code ne peut pas dépasser 10 caractères' };
    }

    return { valid: true };
  }

  /**
   * Détermine le type d'un compte selon son code
   */
  getTypeFromCode(code: string): 'classe' | 'sous_classe' | 'compte' | 'sous_compte' {
    const length = code.length;
    
    if (length === 1) return 'classe';
    if (length === 2) return 'sous_classe';
    if (length >= 3 && length <= 4) return 'compte';
    return 'sous_compte';
  }

  /**
   * Récupère le code parent d'un compte
   */
  getParentCode(code: string): string | null {
    const length = code.length;
    
    if (length <= 1) return null;
    if (length === 2) return code.substring(0, 1);
    if (length >= 3 && length <= 4) return code.substring(0, 2);
    return code.substring(0, length - 1);
  }

  /**
   * Récupère la classe d'un compte
   */
  getClasse(code: string): string {
    return code.substring(0, 1);
  }

  /**
   * Télécharge un fichier blob
   */
  downloadFile(blob: Blob, filename: string): void {
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    window.URL.revokeObjectURL(url);
  }
}