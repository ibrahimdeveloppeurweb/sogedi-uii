import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import {ExcelPreview, ExcelPreviewService} from "@services/extra/excel-preview.service";

@Component({
    selector: 'app-excel-preview',
    templateUrl: './excel-preview.component.html',
    styleUrls: ['./excel-preview.component.scss']
})
export class ExcelPreviewComponent implements OnInit {
    @Input() file: File | null = null;
    @Output() onValidate = new EventEmitter<ExcelPreview>();
    @Output() onCancel = new EventEmitter<void>();

    preview: ExcelPreview | null = null;
    selectedSheet: string = '';
    previewData: any[][] = [];
    sheetInfo: any = null;
    isLoading = false;
    error: string | null = null;
    maxPreviewRows = 500;

    constructor(private excelService: ExcelPreviewService) {}

    ngOnInit() {
        if (this.file) {
            this.loadPreview();
        }
    }

    async loadPreview() {
        if (!this.file) return;

        this.isLoading = true;
        this.error = null;

        try {
            this.preview = await this.excelService.readExcelFile(this.file);

            // Sélectionner la première feuille par défaut
            if (this.preview.sheetNames.length > 0) {
                this.selectedSheet = this.preview.sheetNames[0];
                this.loadSheetPreview();
            }
        } catch (error) {
            this.error = 'Erreur lors de la lecture du fichier Excel';
            console.error('Erreur:', error);
        } finally {
            this.isLoading = false;
        }
    }

    loadSheetPreview() {
        if (!this.preview || !this.selectedSheet) return;

        const fullData = this.preview.data[this.selectedSheet];
        this.previewData = this.excelService.limitPreviewRows(fullData, this.maxPreviewRows);
        this.sheetInfo = this.excelService.getSheetInfo(this.preview.workbook, this.selectedSheet);
    }

    onSheetChange(sheetName: string) {
        this.selectedSheet = sheetName;
        this.loadSheetPreview();
    }

    validateImport() {
        if (this.preview) {
            this.onValidate.emit(this.preview);
        }
    }

    cancelImport() {
        this.onCancel.emit();
    }

    getColumnLetter(index: number): string {
        let result = '';
        while (index >= 0) {
            result = String.fromCharCode(65 + (index % 26)) + result;
            index = Math.floor(index / 26) - 1;
        }
        return result;
    }
}