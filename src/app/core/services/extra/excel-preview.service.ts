import { Injectable } from '@angular/core';
import * as XLSX from 'xlsx';

export interface ExcelPreview {
  sheetNames: string[];
  data: { [sheetName: string]: any[] };
  workbook: XLSX.WorkBook;
}

@Injectable({
  providedIn: 'root'
})
export class ExcelPreviewService {

  constructor() { }

  /**
   * Lit un fichier Excel et retourne un aperçu des données
   */
  async readExcelFile(file: File): Promise<ExcelPreview> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = (e: any) => {
        try {
          const data = new Uint8Array(e.target.result);
          const workbook = XLSX.read(data, { type: 'array' });

          const preview: ExcelPreview = {
            sheetNames: workbook.SheetNames,
            data: {},
            workbook: workbook
          };

          // Lire les données de chaque feuille
          workbook.SheetNames.forEach(sheetName => {
            const worksheet = workbook.Sheets[sheetName];
            preview.data[sheetName] = XLSX.utils.sheet_to_json(worksheet, {
              header: 1, // Utilise les indices numériques comme en-têtes
              defval: '' // Valeur par défaut pour les cellules vides
            });
          });

          resolve(preview);
        } catch (error) {
          reject(error);
        }
      };

      reader.onerror = (error) => reject(error);
      reader.readAsArrayBuffer(file);
    });
  }

  /**
   * Convertit une feuille spécifique en JSON avec en-têtes
   */
  getSheetAsJson(workbook: XLSX.WorkBook, sheetName: string): any[] {
    const worksheet = workbook.Sheets[sheetName];
    return XLSX.utils.sheet_to_json(worksheet, {
      header: 1,
      defval: ''
    });
  }

  /**
   * Obtient les métadonnées d'une feuille
   */
  getSheetInfo(workbook: XLSX.WorkBook, sheetName: string): any {
    const worksheet = workbook.Sheets[sheetName];
    const range = XLSX.utils.decode_range(worksheet['!ref'] || 'A1:A1');

    return {
      range: worksheet['!ref'],
      rows: range.e.r + 1,
      cols: range.e.c + 1,
      sheetName: sheetName
    };
  }

  /**
   * Limite le nombre de lignes pour l'aperçu
   */
  limitPreviewRows(data: any[][], maxRows: number = 10): any[][] {
    return data.slice(0, maxRows);
  }
}