import { Component, OnInit } from "@angular/core";
import { FormArray, FormBuilder, FormGroup } from "@angular/forms";
import { NgbActiveModal, NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { PrevisionListComponent } from "../prevision-list/prevision-list.component";
import Swal from "sweetalert2/dist/sweetalert2.js";
import { Budget } from "@core/models/budget/budget";
import { EmitterService } from "@core/services/extra/emitter.service";
import { PrevisionService } from "@core/services/budget/prevision.service";
import { BudgetService } from "@core/services/budget/budget.service";

// Interfaces pour une meilleure structure
interface Period {
  number: number;
  label: string;
  datafield: string;
  datafieldV: string;
  datafieldR?: string;
  datafieldRV?: string;
  datafieldP?: string;
  datafieldPV?: string;
  datafieldRe?: string;
  datafieldReV?: string;
  datafieldTM?: string;
  datafieldTMV?: string;
  datafieldT?: string;
  datafieldTV?: string;
}

interface DisplayStates {
  etatEaux: boolean;
  etatCarb: boolean;
  etatFourn: boolean;
  etatBureau: boolean;
  etatAssur: boolean;
  etatForm: boolean;
  etatMiss: boolean;
  etatLogiciel: boolean;
  etatProjetMod: boolean;
  etatDefaut: boolean;
}

interface RequiredFields {
  showObservation: boolean;
  showProjet: boolean;
  showLibelle: boolean;
  showAgent: boolean;
  showVehicule: boolean;
  showRessource: boolean;
}

interface ColumnConfig {
  state: keyof DisplayStates;
  fields: (keyof RequiredFields)[];
}

@Component({
  selector: "app-prevision-add",
  templateUrl: "./prevision-add.component.html",
  styleUrls: ["./prevision-add.component.scss"]
})
export class PrevisionAddComponent implements OnInit {
  // Propriétés principales
  title: string = "";
  type: string = "";
  form: FormGroup;
  classeForm: FormGroup;
  prevision: any;
  info: any;
  infoCode: any;
  budget: Budget;

  // États consolidés
  displayStates: DisplayStates = {
    etatEaux: false,
    etatCarb: false,
    etatFourn: false,
    etatBureau: false,
    etatAssur: false,
    etatForm: false,
    etatMiss: false,
    etatLogiciel: false,
    etatProjetMod: false,
    etatDefaut: false
  };

  requiredFields: RequiredFields = {
    showObservation: false,
    showProjet: false,
    showLibelle: false,
    showAgent: false,
    showVehicule: false,
    showRessource: false
  };

  // Données de travail
  montantR: number = 0;
  montantCarburant: number = 0;
  totalSumury: number = 0;
  totalSumuryV: number = 0;
  conventions: any[] = [];
  ressources: any[] = [];

  // Configuration des périodes
  readonly months: Period[] = this.generateMonths();
  readonly quarters: Period[] = this.generateQuarters();

  // Configuration des colonnes
  private readonly COLUMN_CONFIGS: Record<number, ColumnConfig> = {
    // Eau & électricité
    6051: { state: 'etatEaux', fields: ['showLibelle'] },
    6052: { state: 'etatEaux', fields: ['showLibelle'] },
    
    // Carburant
    6053: { state: 'etatCarb', fields: [] },
    
    // Fournitures
    6055: { state: 'etatFourn', fields: ['showRessource', 'showObservation'] },
    6056: { state: 'etatFourn', fields: ['showRessource', 'showObservation'] },
    
    // Bureau
    6222: { state: 'etatBureau', fields: ['showLibelle'] },
    6241: { state: 'etatBureau', fields: ['showLibelle'] },
    6242: { state: 'etatBureau', fields: ['showLibelle'] },
    
    // Assurance véhicule
    62425: { state: 'etatAssur', fields: ['showVehicule', 'showAgent'] },
    
    // Formation
    633: { state: 'etatForm', fields: [] },
    6330: { state: 'etatForm', fields: [] },
    
    // Mission
    6383: { state: 'etatMiss', fields: ['showAgent'] },
    6384: { state: 'etatMiss', fields: ['showAgent'] },
    
    // Licences & logiciels
    212: { state: 'etatLogiciel', fields: ['showObservation', 'showRessource'] },
    213: { state: 'etatLogiciel', fields: ['showObservation', 'showRessource'] },
    2131: { state: 'etatLogiciel', fields: ['showObservation', 'showRessource'] },
    2442: { state: 'etatLogiciel', fields: ['showObservation', 'showRessource'] },
    2441: { state: 'etatLogiciel', fields: ['showObservation', 'showRessource'] },
    2443: { state: 'etatLogiciel', fields: ['showObservation', 'showRessource'] },
    2451: { state: 'etatLogiciel', fields: ['showObservation', 'showRessource'] },
    2444: { state: 'etatLogiciel', fields: ['showObservation', 'showRessource'] },
    
    // Projet MOD
    7061: { state: 'etatProjetMod', fields: ['showProjet'] }
  };

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private previsionService: PrevisionService,
    private budgetService: BudgetService
  ) {
    this.initializeData();
  }

  ngOnInit(): void {
    this.newForm();
  }

  // ===== MÉTHODES DE GÉNÉRATION DE CONFIGURATION =====

  private generateMonths(): Period[] {
    const monthNames = [
      "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
      "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
    ];

    return monthNames.map((name, index) => ({
      number: index + 1,
      label: name,
      datafield: `trimestre${index + 1}`,
      datafieldV: `trimestreV${index + 1}`
    }));
  }

  private generateQuarters(): Period[] {
    return Array.from({ length: 4 }, (_, index) => {
      const num = index + 1;
      return {
        number: num,
        label: `${num}${num === 1 ? 'er' : 'e'} Trimestre`,
        datafield: `trimestre${num}`,
        datafieldV: `trimestreV${num}`,
        datafieldR: `revision${num}`,
        datafieldRV: `revisionV${num}`,
        datafieldP: `pneumatique${num}`,
        datafieldPV: `pneumatiqueV${num}`,
        datafieldRe: `reparation${num}`,
        datafieldReV: `reparationV${num}`,
        datafieldTM: `montantMod${num}`,
        datafieldTMV: `montantModV${num}`,
        datafieldT: `tauxMod${num}`,
        datafieldTV: `tauxModV${num}`
      };
    });
  }

  // ===== MÉTHODES D'INITIALISATION =====

  private initializeData(): void {
    this.prevision = this.previsionService.getPrevision();
    console.log('prevision',this.prevision)
    this.budget = this.budgetService.getBudget();
    this.info = this.previsionService.getInfo();
     if (!this.prevision) {
        console.error('Aucune prévision trouvée dans le service');
        this.prevision = { code: '', libelle: '', uuid_: null };
      }
    
    if (!this.budget) {
      console.error('Aucun budget trouvé dans le service');
      // this.budget = {};
    }
    
    if (!this.info) {
      console.error('Aucune info trouvée dans le service');
      this.info = {
        type: 'show',
        dataSource: [],
        agents: [],
        vehicules: [],
        ressources: [],
        projets: [],
        prime: 0
      };
    }

    this.title = `PRÉVISIONS ${this.prevision.code} - ${this.prevision.libelle}`;
    this.getInformation();
  }

  newForm(): void {
    
    this.form = this.formBuild.group({
      id: [null],
      classes: this.formBuild.array([]),
      deleted: this.formBuild.array([]),
      entretiens: this.formBuild.array([])
    });

    this.classeForm = this.createClasseForm();
    this.loadExistingData();
    this.calculateTotals();
  }

  private createClasseForm(): FormGroup {
    const baseFields = {
      uuid: [null],
      id: [null],
      agent: [null],
      libelleP: [null],
      libelleC: [null],
      convention: [null],
      theme: [null],
      lieu: [null],
      poste: [null],
      libelleR: [null],
      libelleV: [null],
      libelleA: [null],
      projet: [null],
      ressource: [null],
      vehicule: [null],
      local: [null],
      observation: [null],
      motif: [null],
      qte: [null],
      prix: [0],
      montant: [null]
    };

    const periodFields = this.generatePeriodFields();
    return this.formBuild.group({ ...baseFields, ...periodFields });
  }

  private generatePeriodFields(): { [key: string]: any[] } {
    const fields: { [key: string]: any[] } = {};
    
    // Champs mensuels
    for (let i = 1; i <= 12; i++) {
      fields[`trimestre${i}`] = [0];
      fields[`trimestreV${i}`] = [0];
    }

    // Champs trimestriels spécialisés
    for (let i = 1; i <= 4; i++) {
      const fieldTypes = ['pneumatique', 'revision', 'reparation', 'montantMod', 'tauxMod'];
      fieldTypes.forEach(type => {
        fields[`${type}${i}`] = [0];
        fields[`${type}V${i}`] = [0];
      });
    }

    return fields;
  }

  resetClasseForm(): void {
    this.classeForm.reset();
    
    // Réinitialiser explicitement tous les champs numériques à 0
    for (let i = 1; i <= 12; i++) {
      this.classeForm.get(`trimestre${i}`)?.setValue(0);
      this.classeForm.get(`trimestreV${i}`)?.setValue(0);
    }

    for (let i = 1; i <= 4; i++) {
      const fieldTypes = ['pneumatique', 'revision', 'reparation', 'montantMod', 'tauxMod'];
      fieldTypes.forEach(type => {
        this.classeForm.get(`${type}${i}`)?.setValue(0);
        this.classeForm.get(`${type}V${i}`)?.setValue(0);
      });
    }

    // Réinitialiser les prix
    this.montantR = 0;
    this.montantCarburant = 0;
  }
  private loadExistingData(): void {
    if (!this.info?.dataSource) return;

    this.info.dataSource.forEach((element: any) => {
      if (this.formBuild && element) {
        const formData = this.createFormDataFromElement(element);
        const formControl = this.formBuild.group(formData);
        this.classes.push(formControl);
      }
    });
  }

  private createFormDataFromElement(element: any): any {
    const keys = Object.keys(element);
    const specificKeys = this.months.map(m => m.datafieldV);
    const formData: any = {};

    keys.forEach(key => {
      if (specificKeys.includes(key)) {
        formData[key] = this.generateFormControlValue(element, key);
      } else {
        formData[key] = element[key];
      }
    });

    return formData;
  }

  // ===== MÉTHODES DE CONFIGURATION DES COLONNES =====

  generateColumns(code: number): void {
    this.infoCode = code;
    this.resetDisplayStates();

    const config = this.COLUMN_CONFIGS[code] || { state: 'etatDefaut' as keyof DisplayStates, fields: ['showObservation' as keyof RequiredFields] };
    this.applyColumnConfiguration(config);
  }

  private resetDisplayStates(): void {
    Object.keys(this.displayStates).forEach(key => {
      this.displayStates[key as keyof DisplayStates] = false;
    });
    Object.keys(this.requiredFields).forEach(key => {
      this.requiredFields[key as keyof RequiredFields] = false;
    });
  }

  private applyColumnConfiguration(config: ColumnConfig): void {
    this.displayStates[config.state] = true;
    config.fields.forEach(field => {
      this.requiredFields[field] = true;
    });
  }

  // ===== MÉTHODES DE VALIDATION =====

  private validateRequiredFields(element: any): boolean {
    const validations = [
      { condition: this.requiredFields.showLibelle, field: 'local', message: 'Vous devez renseigner le libellé.' },
      { condition: this.requiredFields.showObservation, field: 'observation', message: 'Vous devez renseigner l\'observation.' },
      { condition: this.requiredFields.showRessource, field: 'ressource', message: 'Vous devez sélectionner une ressource.' },
      { condition: this.requiredFields.showAgent, field: 'agent', message: 'Vous devez sélectionner un agent.' },
      { condition: this.requiredFields.showProjet, field: 'projet', message: 'Vous devez sélectionner un projet.' },
      { condition: this.requiredFields.showVehicule, field: 'vehicule', message: 'Vous devez sélectionner un véhicule.' }
    ];

    for (const validation of validations) {
      if (validation.condition && (!element[validation.field] || element[validation.field] === "")) {
        Swal.fire("Attention !", validation.message, "warning");
        return false;
      }
    }

    return true;
  }

  // ===== MÉTHODES D'ACTIONS =====

  addClasse(): void {
    const element = this.classeForm.value;
    
    if (!this.validateRequiredFields(element)) {
      return;
    }

    const prix = this.calculatePrix(element);
    const formGroup = this.createClasseFormGroup(element, prix);
    
    this.classes.push(formGroup);
    this.resetClasseForm();
    this.classeForm.reset();
    this.calculateTotals();
  }

  private calculatePrix(element: any): number {
    if (element.vehicule && !this.displayStates.etatAssur) {
      return this.montantCarburant;
    }
    if (element.ressource) {
      return this.montantR;
    }
    if (this.displayStates.etatMiss) {
      return this.info.prime;
    }
    return 0;
  }

  getFormControlValue(controlName: string): any {
    const control = this.classeForm.get(controlName);
    return control ? control.value : 0;
  }

  private createClasseFormGroup(element: any, prix: number): FormGroup {
    return this.formBuild.group({
      uuid: [null],
      id: [null],
      agent: [element.agent?.uuid || null],
      lieu: [element.lieu || null],
      theme: [element.theme || null],
      libelleA: [element.agent?.libelle || null],
      projet: [element.projet?.uuid || null],
      libelleP: [element.projet?.libelle || null],
      poste: [element.poste || null],
      libelleC: [element.convention?.convention || 'non-defini'],
      convention: [element.convention?.uuid || null],
      ressource: [element.ressource?.uuid || null],
      libelleR: [element.ressource?.libelle || null],
      vehicule: [element.vehicule?.uuid || null],
      libelleV: [element.vehicule?.libelle || null],
      local: [element.local || null],
      observation: [element.observation || null],
      motif: [element.motif || null],
      prix: [prix],
      qte: [element.qte || null],
      montant: [element.montant || null],

      // Champs spécialisés pour assurance
      ...this.generateAssuranceFields(element),
      
      // Champs spécialisés pour projet MOD
      ...this.generateProjetModFields(element),

      // Champs mensuels
      ...this.generateMonthlyFields(element, prix)
    });
  }

  private generateAssuranceFields(element: any): any {
    const fields: any = {};
    for (let i = 1; i <= 4; i++) {
      ['revision', 'pneumatique', 'reparation'].forEach(type => {
        fields[`${type}${i}`] = [element[`${type}${i}`] || 0];
        fields[`${type}V${i}`] = [element[`${type}V${i}`] || element[`${type}${i}`] || 0];
      });
    }
    return fields;
  }

  private generateProjetModFields(element: any): any {
    const fields: any = {};
    for (let i = 1; i <= 4; i++) {
      ['montantMod', 'tauxMod'].forEach(type => {
        fields[`${type}${i}`] = [element[`${type}${i}`] || 0];
        fields[`${type}V${i}`] = [element[`${type}V${i}`] || element[`${type}${i}`] || 0];
      });
    }
    return fields;
  }

  private generateMonthlyFields(element: any, prix: number): any {
    const fields: any = {};
    for (let i = 1; i <= 12; i++) {
      const fieldName = `trimestre${i}`;
      const value = element[fieldName] || 0;
      
      fields[fieldName] = [prix ? prix * value : value];
      fields[`trimestreV${i}`] = [this.generateFormControlValue(element, fieldName, prix)];
    }
    return fields;
  }

  removeClasse(item: any, index: number): void {
    this.classes.removeAt(index);
    this.calculateTotals();
    
    this.deleted.push(
      this.formBuild.group({ uuid: [item.value.uuid] })
    );
  }

  // ===== MÉTHODES DE CALCUL =====

  private calculateTotals(): void {
    this.totalSumury = this.getTotalPrevision(this.classes.value, "prevu");
    this.totalSumuryV = this.getTotalPrevision(this.classes.value, "valide");
  }

  getTotalPrevision(data: any[], type: string): number {
    if (!data || data.length === 0) return 0;

    return data.reduce((total, item) => {
      if (this.displayStates.etatAssur) {
        return total + this.calculateAssuranceTotal(item, type);
      } else if (this.displayStates.etatProjetMod) {
        return total + this.calculateProjetModTotal(item, type);
      } else {
        return total + this.calculateStandardTotal(item, type);
      }
    }, 0);
  }

  private calculateAssuranceTotal(item: any, type: string): number {
    const fields = type === "prevu" 
      ? ['revision', 'reparation', 'pneumatique']
      : ['revisionV', 'reparationV', 'pneumatiqueV'];
    
    return this.quarters.reduce((total, quarter) => {
      return fields.reduce((sum, field) => {
        const fieldName = `${field}${quarter.number}`;
        return sum + (item[fieldName] || 0);
      }, total);
    }, 0);
  }

  private calculateProjetModTotal(item: any, type: string): number {
    const prefix = type === "prevu" ? 'montantMod' : 'montantModV';
    return this.quarters.reduce((total, quarter) => {
      return total + (item[`${prefix}${quarter.number}`] || 0);
    }, 0);
  }

  private calculateStandardTotal(item: any, type: string): number {
    const periods = this.displayStates.etatForm ? this.quarters : this.months;
    const fieldSuffix = type === "prevu" ? '' : 'V';
    
    return periods.reduce((total, period) => {
      const fieldName = `trimestre${fieldSuffix}${period.number}`;
      const value = item[fieldName] || 0;
      const prix = item.prix || 0;
      
      if (type === "valide" && (this.displayStates.etatMiss || this.displayStates.etatFourn || 
          this.displayStates.etatLogiciel || this.displayStates.etatCarb)) {
        return total + (value * prix);
      }
      
      return total + value;
    }, 0);
  }

  // ===== MÉTHODES UTILITAIRES EXISTANTES (CONSERVÉES POUR COMPATIBILITÉ) =====

  generateFormControlValue(element: any, fieldName: string, prix?: number): number {
    const value = element[fieldName];
    if (!value) return 0;
    
    const priceToUse = prix || element.prix || 0;
    return priceToUse > 0 ? value / priceToUse : value;
  }

  generateReformatFormControlValue(element: any, fieldName: string, type: string = null): any {
    if (this.info.type === 'elaboration') {
      return element[fieldName];
    } else {
      if (element.prix != null && element[fieldName] != null && type !== 'prevu') {
        return element[fieldName] * element.prix;
      } else {
        return element[fieldName];
      }
    }
  }

  generateReformatFormControlSpecial(data: any, fieldName: number, type?: string): number {
    let valeur = 0;
    
    if (this.displayStates.etatAssur) {
      const fields = type === 'prevu' 
        ? ['revision', 'reparation', 'pneumatique']
        : ['revisionV', 'reparationV', 'pneumatiqueV'];
      
      valeur = fields.reduce((sum, field) => {
        return sum + (data[`${field}${fieldName}`] || 0);
      }, 0);
    } else if (this.displayStates.etatProjetMod) {
      const prefix = type === 'prevu' ? 'montantMod' : 'montantModV';
      valeur = data[`${prefix}${fieldName}`] || 0;
    } else {
      const fieldPrefix = type === 'prevu' ? 'trimestre' : 'trimestreV';
      valeur = this.generateReformatFormControlValue(data, `${fieldPrefix}${fieldName}`, type);
    }
    
    return valeur;
  }

  onChangeMontant(): void {
    this.totalSumuryV = this.getTotalPrevision(this.classes.value, "valide");
  }

  calculateColumnTotal(datafield: string, type?: string): number {
    let total = 0;
    if (type) {
      for (const control of this.classes.controls) {
        const item = control.value;
        const fieldValue = item && item[type] ? item[type] : 0;
        total += fieldValue;
      }
    } else {
      for (const control of this.classes.controls) {
        const item = control.value;
        const fieldValue = item && item[datafield] ? item[datafield] : 0;
        total += fieldValue;
      }
    }
    return total;
  }

  calculateColumnQte(datafield: string): number {
    let total = 0;
    for (const control of this.classes.controls) {
      const item = control.value;
      const fieldValue = item && item[datafield] ? item[datafield] : 0;
      const prixValue = item && item["prix"] ? item["prix"] : 0;
      total += prixValue > 0 ? fieldValue / prixValue : 0;
    }
    return total;
  }

  calculateMoyenQteRow(item: any, datafield: string): number {
    const fieldValue = item && item.get(datafield).value ? item.get(datafield).value : 0;
    const prixValue = item && item.get("prix").value ? item.get("prix").value : 0;
    return prixValue > 0 ? fieldValue / prixValue : 0;
  }

  calculColumMoyenQte(item: any, data: any[], type?: string, calcul?: string): number {
    let total = 0;
    for (const month of data) {
      if (type === "prevu") {
        total += item && item.get(month.datafield).value ? item.get(month.datafield).value : 0;
      } else {
        total += item && item.get(month.datafieldV).value ? item.get(month.datafieldV).value : 0;
      }
    }
    
    if (calcul === 'moyenne') {
      const prixValue = item && item.get("prix").value ? item.get("prix").value : 0;
      return prixValue > 0 ? total / prixValue : 0;
    } else {
      return total;
    }
  }

  calculColumMontantTotal(item?: any, data?: any[], type?: string, calcul?: string): number {
    let total = 0;

    if (type === "prevu") {
      if (calcul === 'total') {
        // Pour les assurances
        for (const quarter of data) {
          const valeurs = [quarter.datafieldR, quarter.datafieldRe, quarter.datafieldP];
          total += valeurs.reduce((sum, valeur) => {
            return sum + (item && item.get(valeur) ? item.get(valeur).value : 0);
          }, 0);
        }
      } else {
        for (const quarter of data) {
          const valeur = calcul && calcul !== 'multiplie' ? quarter[calcul] : quarter.datafield;
          total += item && item.get(valeur) ? item.get(valeur).value : 0;
        }
      }
    } else {
      if (calcul === 'total') {
        // Pour les assurances validées
        for (const quarter of data) {
          const valeurs = [quarter.datafieldRV, quarter.datafieldReV, quarter.datafieldPV];
          total += valeurs.reduce((sum, valeur) => {
            return sum + (item && item.get(valeur) ? item.get(valeur).value : 0);
          }, 0);
        }
      } else {
        for (const quarter of data) {
          const valeur = calcul && calcul !== 'multiplie' ? quarter[calcul] : quarter.datafieldV;
          total += item && item.get(valeur) ? item.get(valeur).value : 0;
        }
        if (calcul === 'multiplie') {
          total *= item.get('prix').value;
        }
      }
    }
    return total;
  }

  updateValeurTotal(controls: any[], data: any[], type?: string, calcul?: string, champ?: string): number {
    let total = 0;
    
    for (const control of controls) {
      const item = control.value;
      const prixValue = item && item['prix'] ? item['prix'] : 0;
      let fieldValue = 0;

      for (const month of data) {
        if (calcul === 'total' && type === 'prevu') {
          fieldValue += (item && item[month.datafieldR] ? item[month.datafieldR] : 0) +
                       (item && item[month.datafieldP] ? item[month.datafieldP] : 0) +
                       (item && item[month.datafieldRe] ? item[month.datafieldRe] : 0);
        } else if (calcul === 'total' && type === 'valide') {
          fieldValue += (item && item[month.datafieldRV] ? item[month.datafieldRV] : 0) +
                       (item && item[month.datafieldPV] ? item[month.datafieldPV] : 0) +
                       (item && item[month.datafieldReV] ? item[month.datafieldReV] : 0);
        } else {
          if (type === 'prevu') {
            const field = ['datafieldR', 'datafieldRe', 'datafieldP', 'datafieldT', 'datafieldTM'].includes(calcul) 
              ? month[calcul] : month.datafield;
            fieldValue += item && item[field] ? item[field] : 0;
          } else {
            const field = ['datafieldRV', 'datafieldTV'].includes(calcul) 
              ? month[calcul] : month.datafieldV;
            fieldValue += item && item[field] ? item[field] : 0;
          }
        }
      }

      if (champ === 'moyenne') {
        total += prixValue > 0 ? fieldValue / prixValue : 0;
      } else if (champ === 'multiple') {
        total += prixValue * fieldValue;
      } else {
        total += fieldValue;
      }
    }
    return total;
  }

  // ===== MÉTHODES D'ÉVÉNEMENTS =====

  selectVehicule(event: any): void {
    const valeur = this.info.vehicules?.find(res => res.id === event.id);
    this.montantCarburant = valeur?.montantC || 0;
  }

  selectRessource(event: any): void {
    const valeur = this.info.ressources?.find(res => res.id === event.id);
    this.montantR = valeur?.prix || 0;
  }

  selectProjet(event: any): void {
    if (this.info?.projet) {
      const valeur = this.info.projet.find(res => res.id === event.id);
      if (valeur) {
        this.conventions.push(valeur);
      }
    }
  }

  getRessource(ressources: any[], code: any): any[] {
    this.ressources = ressources.filter(item => 
      item.compteAuxi === code || item.sousCompte === code
    );
    return this.ressources;
  }


  getInformation() {
    let row = this.previsionService.getPrevision();
    let budget = this.budgetService.getBudget();
    let info = this.previsionService.getInfo();
    
    // Vérifications de sécurité
    if (!row || !info) {
      console.error('Données manquantes pour initialiser le composant');
      return;
    }

    let valeur = row.ref ? row.ref : parseInt(row.code, 10);
    console.log('Valeur pour generateColumns:', valeur, 'Info:', info, 'Budget:', budget, 'Row:', row);
    
    this.generateColumns(valeur);
  }

  // getInformation(): void {
  //   const row = this.previsionService.getPrevision();
  //   const valeur = row.ref || parseInt(row.code, 10);
  //   this.generateColumns(valeur);
  // }

  show(): void {
    this.modale(PrevisionListComponent, "modal-basic-title", "xl", true, "static");
  }

  modale(component: any, type: string, size: string, center: boolean, backdrop: any): void {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then(
      (result: any) => { },
      reason => { }
    );
  }

  // ===== MÉTHODE DE SOUMISSION =====

  onSubmit(): void {
    // Validation des permissions
    if (this.type === "elaboration" && this.budget.statut === "TERMINER") {
      Swal.fire("Attention !", "Vous ne pouvez pas effectuer d'opération, ce planning est clôturé.", "warning");
      return;
    }

    if (this.type === "planning" && this.budget.periode === "TERMINER") {
      Swal.fire("Attention !", "Vous ne pouvez pas effectuer d'opération, ce planning est clôturé.", "warning");
      return;
    }

    if (this.type === "show" && this.budget.statut !== "VALIDE" && this.budget.statut !== "TERMINER") {
      Swal.fire("Attention !", "Vous ne pouvez pas effectuer d'opération.", "warning");
      return;
    }

    // Préparation des données
    console.log(' this.prevision.uuid_', this.prevision)
    const previsions = this.classes.value.map(data => ({
      uuid: data.uuid,
      locale: data.local,
      interface: this.info.type,
      circuit: this.budgetService.getType() ? this.budgetService.getType() : null,
      lieu: data.lieu,
      observation: data.observation,
      projet: data.projet,
      convention: data.convention,
      ville: data.ville,
      theme: data.theme,
      motif: data.motif,
      qte: data.qte,
      prix: data.prix,
      poste: data.poste,
      ressource: data.ressource,
      vehicule: data.vehicule,
      beneficiaire: data.agent,
      besoin_budget: this.info.type === "show" ? data.besoinBudget : this.info.uuid,
      option_besoin: this.info.type === "show" ? data.optionBesoinBudget : this.prevision.uuid_,
      budget: this.info.type === "show" ? this.info.uuid : null,
      periodes: this.generatePeriodes(data)
    }));

    // Envoi des données
    console.log('previsions',previsions)
    const formdata = new FormData();
    formdata.append("data", JSON.stringify(previsions));
    formdata.append("deleted", JSON.stringify(this.form.value.deleted));

    this.previsionService.add(formdata).subscribe(res => {
      if (res.status === "success") {
        this.emitter.emit({ action: "PREVISION", payload: res });
        this.onClose();
      }
    });
  }

  private generatePeriodes(data: any): any[] {
    const periodes = [];
    
    // Périodes 1-4 (trimestres)
    for (let i = 1; i <= 4; i++) {
      periodes.push({
        uuid: null,
        numero: i,
        montant: this.generateReformatFormControlSpecial(data, i, 'prevu'),
        montantV: this.generateReformatFormControlSpecial(data, i, 'valide'),
        revision: data[`revision${i}`],
        revisionV: data[`revisionV${i}`],
        pneumatique: data[`pneumatique${i}`],
        pneumatiqueV: data[`pneumatiqueV${i}`],
        reparation: data[`reparation${i}`],
        reparationV: data[`reparationV${i}`],
        tauxMod: data[`tauxMod${i}`],
        tauxModV: data[`tauxModV${i}`],
        montantMod: data[`montantMod${i}`],
        montantModV: data[`montantModV${i}`]
      });
    }

    // Périodes 5-12 (mois)
    for (let i = 5; i <= 12; i++) {
      periodes.push({
        uuid: null,
        numero: i,
        montant: data[`trimestre${i}`],
        montantV: this.generateReformatFormControlValue(data, `trimestreV${i}`)
      });
    }

    return periodes;
  }

  onClose(): void {
    this.form.reset();
    this.modal.close("ferme");
  }

  // ===== GETTERS =====

  get classes(): FormArray {
    return this.form.get("classes") as FormArray;
  }

  get deleted(): FormArray {
    return this.form.get("deleted") as FormArray;
  }

  get entretiens(): FormArray {
    return this.form.get("entretiens") as FormArray;
  }

  get f() {
    return this.form.controls;
  }

  get v() {
    return this.classeForm.controls;
  }

  // Getters pour compatibilité avec le template existant
  get etatEaux(): boolean { return this.displayStates.etatEaux; }
  get etatCarb(): boolean { return this.displayStates.etatCarb; }
  get etatFourn(): boolean { return this.displayStates.etatFourn; }
  get etatBureau(): boolean { return this.displayStates.etatBureau; }
  get etatAssur(): boolean { return this.displayStates.etatAssur; }
  get etatForm(): boolean { return this.displayStates.etatForm; }
  get etatMiss(): boolean { return this.displayStates.etatMiss; }
  get etatLogiciel(): boolean { return this.displayStates.etatLogiciel; }
  get etatProjetMod(): boolean { return this.displayStates.etatProjetMod; }
  get etatDefaut(): boolean { return this.displayStates.etatDefaut; }

  get showObservation(): boolean { return this.requiredFields.showObservation; }
  get showProjet(): boolean { return this.requiredFields.showProjet; }
  get showLibelle(): boolean { return this.requiredFields.showLibelle; }
  get showAgent(): boolean { return this.requiredFields.showAgent; }
  get showVehicule(): boolean { return this.requiredFields.showVehicule; }
  get showRessource(): boolean { return this.requiredFields.showRessource; }
}