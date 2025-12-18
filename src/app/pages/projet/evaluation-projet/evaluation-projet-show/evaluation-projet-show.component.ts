import { Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { ProjectNature } from '@core/enums/project.enum';
import { StatusColors } from '@core/enums/status-colors.enum';
import { ProjectEvaluation } from '@core/models/projet/projet';
import { ProjetService } from '@core/services/projet/projet.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import { EvaluationProjetAddComponent } from '../evaluation-projet-add/evaluation-projet-add.component';

@Component({
  selector: 'app-evaluation-projet-show',
  templateUrl: './evaluation-projet-show.component.html',
  styleUrl: './evaluation-projet-show.component.scss'
})
export class EvaluationProjetShowComponent implements OnInit {
  @Input() projet: any;
  @Output() reload = new EventEmitter<void>();
  @Output() edit: EventEmitter<void> = new EventEmitter();
  @ViewChild("viewFile", { static: false }) previewFiles: ElementRef;

  legende!: string;
  theming = GlobalComponent.theming;

  criteresQse: { id: string; label: string }[] = [
    {
      id: "conformite",
      label:
        "Conformité des résultats de contrôle des composants ou des éléments constitutifs de l’ouvrag"
    },
    { id: "esthetique", label: "Esthétique, finition de l’ouvrage" },
    { id: "degradation1", label: "Dégradation sur une période de 1 an" },
    {
      id: "drainage",
      label:
        "Ouvrages de drainage non fonctionnels pendant la période de garantie"
    },
    {
      id: "pointCritique",
      label:
        "Dégradations -points critique (Ravines transversales de plus de 20 cm, ornières à grand rayon, bourbier après réception partielle)"
    },
    { id: "iri", label: "L’uni pour les routes revêtues" },
    { id: "degradation2", label: "Dégradation à 2 ans Type A et Type B UEMOA" },
    { id: "deflexions", label: "Déflexions en fin des travaux" },
    { id: "securite", label: "Sécurité" },
    { id: "environnement", label: "Environnement" }
  ];

  entretien = [
    ProjectNature.ENTRETIEN as string,
    ProjectNature.REHABILITATION_REVERTU as string,
    ProjectNature.REHABILITATION_TERRE as string,
    ProjectNature.REPROFILAGE as string,
    ProjectNature.REPROFILAGE_LEGER as string,
    ProjectNature.REPROFILAGE_LOURD as string,
    ProjectNature.TRAVAUX_REHABILITATION as string
  ];

  routeNeuve = [
    ProjectNature.VOIRIE as string,
    ProjectNature.NEUF_VOIRIE as string,
    ProjectNature.TERRE as string
  ];

  qeCriteres: { id: string, label: string, compute: any, note: number, color: StatusColors }[] = [];
  sCriteres: { id: string, label: string, compute: any, note: number, color: StatusColors }[] = [];
  delai!: { id: string, label: string, compute: any, note: number, color: StatusColors };
  recap: { id: string, label: string, note: number, maxNote: number, color: StatusColors }[] = [];
  hasEvaluation: boolean = false;
  file: any;

  constructor(
    private modalService: NgbModal,
    private projetService: ProjetService,
  ) { }

  ngOnInit() {
    if (this.projet) {
      this._setEvaluationInfo();
    }
  }

  ngOnChanges(): void {
    if (this.projet) {
      this._setEvaluationInfo();
    }
  }

    
  onAdd() {
    const modalRef = this.modalService.open(EvaluationProjetAddComponent, { centered: true, size: 'xl', backdrop: 'static', animation: true });
    modalRef.componentInstance.modalRefData = {projet: this.projet, edit: false};
    modalRef.result.then((result: any) => {
      this.reload.emit();
      this._setEvaluationInfo();
    }, (reason) => {});
  }

  onEdit() {
    const modalRef = this.modalService.open(EvaluationProjetAddComponent, { centered: true, size: 'xl', backdrop: 'static', animation: true });
    modalRef.componentInstance.modalRefData = {projet: this.projet, edit: true};
    modalRef.result.then((result: any) => {
      this.reload.emit();
      this._setEvaluationInfo();
    }, (reason) => {});
  }

  public onShowFile() {
    if (this.projet.nature == ProjectNature.ART as string) {
      this.legende = 'assets/images/sogedi/evaluation/controle1.PNG';
    }

    if (this.projet.nature == ProjectNature.POINT_TEMPS as string) {
      this.legende = 'assets/images/sogedi/evaluation/controle2.PNG';
    }

    if (this.routeNeuve.includes(this.projet.nature)) {
      this.legende = 'assets/images/sogedi/evaluation/controle4.PNG';
    }

    if (this.entretien.includes(this.projet.nature)) {
      this.legende = 'assets/images/sogedi/evaluation/controle3.PNG';
    }

    this.modal(this.previewFiles, "modal-basic-title", "xl", true, "static");
  }

  public isEvaluated(evaluation: ProjectEvaluation) {
    return evaluation
      ? this._arrayFromEvaluation(evaluation).some(item => item.value != null)
      : false;
  }

  public autreQseProjet(evaluation: ProjectEvaluation) {
    return this._arrayFromEvaluation(evaluation).filter(
      item =>
        item.critere != "cadence" &&
        item.critere != "gravite" &&
        item.critere != "accidents" &&
        item.critere != "frequence"
    );
  }

  public securiteProjet(evaluation: ProjectEvaluation) {
    return this._arrayFromEvaluation(evaluation).filter(
      item =>
        item.critere == "gravite" ||
        item.critere == "accidents" ||
        item.critere == "frequence"
    );
  }

  public qualityEnv(evaluation: ProjectEvaluation) {
    return this.autreQseProjet(evaluation).map(item => {
      return {
        id: item.critere,
        label: this._label(item),
        compute: this._compute(item),
        note: this._note(item),
        color: this._bgColor(item.critere, this._note(item))
      };
    });
  }

  public security(evaluation: ProjectEvaluation) {
    return this.securiteProjet(evaluation).map(item => {
      return {
        id: item.critere,
        label: this._label(item),
        compute: this._compute(item),
        note: this._secuItemNote(item),
        color: this._secuItemColor(this._secuItemNote(item))
      };
    });
  }

  public displayCompute(formula: string) {
    return formula.length <= 20;
  }

  private _arrayFromEvaluation(evaluation: ProjectEvaluation) {
    return Object.entries(evaluation).map((entry) => {
      return { critere: entry[0], value: entry[1] };
    }).filter(item => item.value != null);
  }

  private _qseColor(value: number) {
    const percentage = (value / 60) * 100;
    if (percentage < 50) return StatusColors.RED;
    if (percentage >= 50 && percentage < 60) return StatusColors.ORANGE;
    if (percentage >= 60 && percentage < 80) return StatusColors.LIGTH_GREEN;
    if (percentage >= 80) return StatusColors.GREEN;
    return StatusColors.RED;
  }

  private _totalColor(value: number) {
    if (value < 50) return StatusColors.RED;
    if (value >= 50 && value < 60) return StatusColors.ORANGE;
    if (value >= 60 && value < 80) return StatusColors.LIGTH_GREEN;
    if (value >= 80) return StatusColors.GREEN;
    return StatusColors.RED;
  }

  private _note(item: { critere: string, value: number }) {
    switch (item.critere) {
      case "conformite":
        return this._conformite(item.value);

      case "esthetique":
        return item.value;

      case "degradation1":
        return this._degradation1(item.value);

      case "degradation2":
        return this._degradation2(item.value);

      case "drainage":
        return this._drainage(item.value);

      case "pointCritique":
        return this._pointCritique(item.value);

      case "iri":
        return this._iri(item.value);

      case "deflexions":
        return this._deflexions(item.value);


      case "environnement":
        return this._environnement(item.value);

      default:
        return null;
    }
  }

  private _label(item: { critere: string, value: number }) {
    switch (item.critere) {
      case "conformite":
        return "Conformité des résultats de contrôle des composants ou des éléments constitutifs de l’ouvrage";

      case "esthetique":
        return "Esthétique, finition de l’ouvrage";

      case "degradation1":
        return "Dégradation sur une période de 1 an";

      case "degradation2":
        return "Dégradation à 2 ans Type A et Type B UEMOA";

      case "drainage":
        return 'Ouvrages de drainage non fonctionnels pendant la période de garantie';

      case "pointCritique":
        return "Dégradations -points critique (Ravines transversales de plus de 20 cm, ornières à grand rayon, bourbier après réception partielle)";

      case "iri":
        return "L’uni pour les routes revêtues";

      case "deflexions":
        return "Déflexions en fin des travaux";

      case "gravite":
        return "Taux de gravité d’accident (TG)";

      case "accidents":
        return "Nombre d’accidents mortels pour un chantier donné";

      case "frequence":
        return "Taux de Fréquence d’accident avec arrêt de travaux";

      case "environnement":
        return "Environnement";

      default:
        return null;
    }
  }

  private _compute(item: { critere: string, value: number }) {
    switch (item.critere) {
      case "conformite":
        return conformiteCompute;

      case "esthetique":
        return esthetiqueCompute;

      case "degradation1":
        return degradation1Compute;

      case "degradation2":
        return degradation2Compute;

      case "drainage":
        return drainageCompute;

      case "pointCritique":
        return pointCritiqueCompute;

      case "iri":
        return "Mesure de l’IRI";

      case "deflexions":
        return deflexionsCompute;

      case "gravite":
        return tgCompute;

      case "accidents":
        return "Dénombrement";

      case "frequence":
        return tfCompute;

      case "environnement":
        return environnementCompute;

      default:
        return null;
    }
  }

  private _bgColor(critere: string, note: number): StatusColors | null {
    switch (critere) {
      case "conformite":
        if (note === 30) return StatusColors.GREEN;
        if (note === 20) return StatusColors.LIGTH_GREEN;
        if (note === 10) return StatusColors.ORANGE;
        if (note === 0) return StatusColors.RED;
        break;

      case "esthetique":
        if (note === 5) return StatusColors.GREEN;
        if (note === 0) return StatusColors.RED;
        break;

      case "degradation1":
        if (note === 40) return StatusColors.GREEN;
        if (note === 30) return StatusColors.LIGTH_GREEN;
        if (note === 20) return StatusColors.ORANGE;
        if (note === 0) return StatusColors.RED;
        break;

      case "degradation2":
        if (note === 15) return StatusColors.GREEN;
        if (note === 5) return StatusColors.ORANGE;
        if (note === 0) return StatusColors.RED;
        break;

      case "drainage":
        if (note === 15) return StatusColors.GREEN;
        if (note === 5) return StatusColors.ORANGE;
        if (note === 0) return StatusColors.RED;
        break;

      case "pointCritique":
        if (note === 30) return StatusColors.GREEN;
        if (note === 20) return StatusColors.ORANGE;
        if (note === 0) return StatusColors.RED;
        break;

      case "iri":
        if (note === 10) return StatusColors.GREEN;
        if (note === 5) return StatusColors.ORANGE;
        if (note === 0) return StatusColors.RED;
        break;

      case "deflexions":
        if (note === 15) return StatusColors.GREEN;
        if (note === 10) return StatusColors.LIGTH_GREEN;
        if (note === 5) return StatusColors.ORANGE;
        if (note === 0) return StatusColors.RED;
        break;

      case "environnement":
        if (note === 5) return StatusColors.GREEN;
        if (note === 0) return StatusColors.RED;
        break;

      default:
        return null;
    }

    return null;
  }

  private _secuItemColor(note: number) {
    switch (note) {
      case 5:
        return StatusColors.GREEN;

      case 0:
        return StatusColors.RED;

      default:
        return null;
    }
  }

  private _secuItemNote(item: { critere: string, value: number }) {
    switch (item.critere) {
      case "gravite":
        return item.value > 0.02 ? 0 : 5;

      case "accidents":
        return item.value > 0 ? 0 : 5;

      case "frequence":
        return item.value > 0.02 ? 0 : 5;

      default:
        return null;
    }
  }

  private _cadenceColor(note: number) {
    switch (note) {
      case 40:
        return StatusColors.GREEN;

      case 30:
        return StatusColors.ORANGE;

      case 20:
        return StatusColors.ORANGE;

      case 10:
        return StatusColors.ORANGE;

      case 0:
        return StatusColors.RED;

      default:
        return null;
    }
  }

  private _conformite(value: number) {
    if (!value) return 0;
    if (value < 80) return 0;
    if (value >= 80 && value <= 89) return 10;
    if (value == 100) return 30;
    return 0;
  }

  private _environnement(value: number) {
    return (value > 95) ? 5 : 0;
  }

  private _cadence(value: number) {
    if (!value) return 0;
    if (value < 60) return 0;
    if (value >= 60 && value < 70) return 10;
    if (value >= 70 && value < 80) return 20;
    if (value >= 80 && value < 95) return 30;
    if (value >= 95) return 40;
    return 0;
  }

  private _degradation1(value: number) {
    if (!value) return 0;
    if (value > 0.75) return 0;
    if (value > 0.5 && value <= 0.75) return 20;
    if (value > 0.25 && value <= 0.5) return 30;
    if (value > 0 && value < 0.25) return 40;
    return 0;
  }

  private _drainage(value: number) {
    if (!value) return 0;
    if (value > 0.75) return 0;
    if (value > 0 && value <= 0.75) return 5;
    if (value == 0) return 15;
    return 0;
  }

  private _pointCritique(value: number) {
    if (!value) return 0;
    if (value > 2) return 0;
    if (value > 0 && value <= 2) return 20;
    if (value == 0) return 30;
    return 0;
  }

  private _iri(value: number) {
    if (!value) return 0;
    if (value > 3.5) return 0;
    if (value > 2.5 && value <= 3.5) return 5;
    if (value <= 2.5) return 10;
    return 0;
  }

  private _degradation2(value: number) {
    if (!value) return 0;
    if (value == 1) return 15;
    if (value == 2) return 5;
    if (value >= 3 && value <= 7) return 15;
    return 0;
  }

  private _deflexions(value: number) {
    if (!value) return 0;
    if (value < 85) return 0;
    if (value >= 85 && value < 90) return 5;
    if (value >= 90 && value < 100) return 10;
    if (value == 100) return 15;
    return 0;
  }

  private _setEvaluationInfo() {
    this.qeCriteres = this.qualityEnv(this.projet.projectEvaluation);
    this.sCriteres = this.security(this.projet.projectEvaluation);
    this.delai = {
      id: "cadence",
      label: "Cadence d'exécution",
      compute: "TCE=TEP/TCD",
      note: this._cadence(this.projet.projectEvaluation.cadence),
      color: this._cadenceColor(this._cadence(this.projet.projectEvaluation.cadence))
    };

    this.recap = [
      {
        id: "qse",
        label: "Qualité, Sécurité et Environnement",
        note: this.projet.poids.qse,
        maxNote: 60,
        color: this._qseColor(this.projet.poids.qse)
      },
      {
        id: "delai",
        label: "Délai",
        note: this.projet.poids.delai,
        maxNote: 40,
        color: this._cadenceColor(this.projet.poids.delai)
      },
      {
        id: "poids",
        label: "Poids Total",
        note: this.projet.poids.qse + this.projet.poids.delai,
        maxNote: 100,
        color: this._totalColor(
          this.projet.poids.qse + this.projet.poids.delai
        )
      }
    ];

    this.hasEvaluation = this.isEvaluated(this.projet.projectEvaluation);
  }

  private modal(component, type, size, center, backdrop, style?) {
    this.modalService
      .open(component, {
        windowClass: style,
        ariaLabelledBy: type,
        size: size,
        centered: center,
        backdrop: backdrop
      })
      .result.then(
        result => { },
        reason => { }
      );
  }
}

const conformiteCompute = `TC = Nb de résultats de contrôle / Nb d\'essai efectués`;

const esthetiqueCompute = `Dénombrement de de Nids d’abeille, colmatage, déformation de surface, fissures Appréciation de la finition des équipements`;

const environnementCompute = `Taux de mise en œuvre du PGES (TPGES) est fonction de AC: Action Conforme; AM: Action à Améliorer; ANC: Action Non Conforme; OPGES: Obligation du PGES`;

const degradation1Compute = `(Surface totale des plaques présentant au moins un point de dégradation) / (la surface totale traitée pour le même contrat)`;

const drainageCompute = `Tof = (Nombre d’ouvrage non fonctionnels * 100 / Nombre total d’ouvrage réalisé)`;

const pointCritiqueCompute = `Nombre de dégradation x 10 / Linéaire en km traité`;

const degradation2Compute = `IS (Fonction de Indice de déformation Id et indice de fissuration If)`;

const deflexionsCompute = `Mesure de déflexion – (D90 = Dm + k * écart type / voir évaluation essai de déflexion)`;

const tgCompute = `TG = (Nb d\'heures perdues / Nb d\'heures travaillées) * 1000`;

const tfCompute = `TF = (Nb A.T avec Arrêt / Nb de Salariés) * 1000`;
