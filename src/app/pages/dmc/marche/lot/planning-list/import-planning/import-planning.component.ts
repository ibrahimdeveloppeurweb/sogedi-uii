import {Component, OnInit} from '@angular/core';
import {ExcelPreview} from "@services/extra/excel-preview.service";
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";
import {LotService} from "@services/dmc/lot.service";
import {EmitterService} from "@services/extra/emitter.service";
import {PlanningProjetService} from "@services/dmc/planning-projet.service";

@Component({
    selector: 'app-import-planning',
    templateUrl: './import-planning.component.html',
    styleUrls: ['./import-planning.component.scss'],
})
export class ImportPlanningComponent implements OnInit {

    title = 'Importation Planning Projet';

    loading: boolean = false;

    selectedFile: File | null = null;

    constructor(
        public activeModal: NgbActiveModal,
        private emitter: EmitterService,
        private lotService: LotService,
        private planningProjetService: PlanningProjetService,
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
                let lot = this.lotService.getLot()
                let planning = this.planningProjetService.getPlanning()
                formData.append('lotUuid', lot.uuid);
                formData.append('dqUuid', planning.uuid);
                this.planningProjetService.import(formData).subscribe(res => {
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