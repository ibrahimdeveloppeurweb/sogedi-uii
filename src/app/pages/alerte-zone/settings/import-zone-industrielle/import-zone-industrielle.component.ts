import { Component } from '@angular/core';
import { EmitterService } from '@core/services/extra/emitter.service';
import { ExcelPreview } from '@core/services/extra/excel-preview.service';
import { ZoneIndustrielleService } from '@core/services/zone-industrielle/zone-industrielle.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-import-zone-industrielle',
  templateUrl: './import-zone-industrielle.component.html',
  styleUrl: './import-zone-industrielle.component.scss'
})
export class ImportZoneIndustrielleComponent {
  title = 'Importation Zone Industrielle';
  
      loading: boolean = false;
  
      selectedFile: File | null = null;
  
      constructor(
          public activeModal: NgbActiveModal,
          private emitter: EmitterService,
          private zoneIndustrielleService: ZoneIndustrielleService,
      ) {
      }
  
      ngOnInit() {}
  
      onFileSelected(event: any) {
          const file = event.target.files?.[0];
          if (file) {
              this.selectedFile = file;
          }
      }
  
      onPreviewValidated(preview: any) {
          console.log('Aperçu validé:', preview);
          // Ici vous pouvez traiter les données validées
          // par exemple, les envoyer à votre API
          this.processExcelData(preview);
      }
  
      onPreviewCancelled() {
          this.selectedFile = null;
          // Réinitialiser le file input
          const fileInput = document.querySelector('.file-input') as HTMLInputElement;
          if (fileInput) {
              fileInput.value = '';
          }
      }
  
      private processExcelData(preview: ExcelPreview) {
          // Exemple de traitement des données
          preview.sheetNames.forEach(sheetName => {
              const sheetData = preview.data[sheetName];
              console.log(`Données de la feuille ${sheetName}:`, sheetData);
  
              // Convertir en format JSON si nécessaire
              if (sheetData.length > 0) {
                  const headers = sheetData[0];
                  const rows = sheetData.slice(1);
  
                  const jsonData = rows.map(row => {
                      const obj: any = {};
                      headers.forEach((header, index) => {
                          obj[header] = row[index] || null;
                      });
                      return obj;
                  });
  
                  console.log(`JSON pour ${sheetName}:`, jsonData);
  
  
                  const formData = new FormData();
                  formData.append('file', this.selectedFile, this.selectedFile.name);
                  
                  this.zoneIndustrielleService.import(formData).subscribe(res => {
                      console.log(res);
                      if (res.status === 'success') {
                          this.activeModal.close();
                          this.activeModal.dismiss();
                      }
                      this.emitter.stopLoading();
                  });
              }
          });
      }
  
      onClose(){
          this.activeModal.close();
      }
}
