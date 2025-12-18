import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProjectNature } from '@core/enums/project.enum';
import { PoidsProjet, ProjectEvaluation, Projet } from '@core/models/projet/projet';
import { EmitterService } from '@core/services/extra/emitter.service';
import { ProjetService } from '@core/services/projet/projet.service';
import { environment } from '@env/environment';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Subscription } from 'rxjs';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-evaluation-projet-add',
  templateUrl: './evaluation-projet-add.component.html',
  styleUrl: './evaluation-projet-add.component.scss'
})
export class EvaluationProjetAddComponent implements OnInit, OnDestroy {
  private _STATE: ProjectEvaluation = defaultState;
  @Input() modalRefData = {
    projet: null,
    edit: false,
  }
  form: FormGroup = this.formBuild.group({
    accidents: [null, [Validators.required]],
    frequence: [null, [Validators.required]],
    gravite: [null, [Validators.required]],
    cadence: [null, [Validators.required]]
  });

  projet!: Projet;
  nature = ProjectNature;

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

  publicUrl = environment.publicUrl;
  title: string = "";
  edit: boolean = false;
  submit: boolean = false;
  theming = GlobalComponent.theming;
  required = GlobalComponent.validation;

  private _subs: Subscription[] = [];

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private projetService: ProjetService
  ) {
    this.edit = this.projetService.edit;
  }

  ngOnInit(): void {
    this.projet = this.modalRefData?.projet ?? null;
    this.edit = this.modalRefData?.edit ?? false;
    if (this.projet) {
      this._updateForm();
      if (this.projet.projectEvaluation) {
        this._STATE = { ...this.projet.projectEvaluation }
      }
      this.form.patchValue(this._STATE);
      this._setState();
    }
  }

  ngOnDestroy(): void {
    for (const sub of this._subs) {
      sub.unsubscribe();
    }
  }

  get isEntretien() {
    return this.entretien.includes(this.projet.nature);
  }

  get isNeuf() {
    return this.routeNeuve.includes(this.projet.nature);
  }

  get isArt() {
    return this.projet.nature == ProjectNature.ART as string;
  }

  get isPAT() {
    return this.projet.nature == ProjectNature.POINT_TEMPS as string;
  }

  public getControl(name: string) {
    return this.form.controls[name];
  }

  private _createControl(names: string[]) {
    names.forEach((name) => {
      this.form.addControl(
        name,
        this.formBuild.control(null, [Validators.required])
      );
    });
  }

  private _updateForm() {
    const nature = this.projet.nature;

    if (nature == ProjectNature.ART as string) {
      this._createControl(['conformite', 'esthetique']);
    }

    if (nature == ProjectNature.POINT_TEMPS as string) {
      this._createControl(['degradation1']);
    }

    if (this.entretien.includes(nature)) {
      this._createControl(['drainage', 'pointCritique']);
    } else {
      this._createControl(['environnement']);
    }

    if (this.routeNeuve.includes(nature)) {
      this._createControl(["iri", "degradation2", "deflexions"]);
    }

    this.form.updateValueAndValidity();
  }

  private _setState() {
    const sub = this.form.valueChanges.subscribe(
      value => (this._STATE = Object.assign(this._STATE, value))
    );

    this._subs.push(sub);
  }

  private _conformite(value: number) {
    if (!value) return 0;
    if (value < 80) return 0;
    if (value >= 80 && value <= 89) return 10;
    if (value == 100) return 30;
    return 0;
  }

  private _esthetique() {
    return this._STATE.esthetique;
  }

  private _securite() {
    const accidents = (this._STATE.accidents && this._STATE.accidents > 0) ? 0 : 5;
    const tg = (this._STATE.gravite && this._STATE.gravite > 0.02) ? 0 : 5;
    const tf = (this._STATE.frequence && this._STATE.frequence > 0.02) ? 0 : 5;
    return accidents + tg + tf;
  }

  private _environnement() {
    return (this._STATE.environnement && this._STATE.environnement > 95) ? 5 : 0;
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

  private _getPoids(): PoidsProjet {
    const qse =
      this._conformite(this._STATE.conformite) +
      this._deflexions(this._STATE.deflexions) +
      this._degradation1(this._STATE.degradation1) +
      this._degradation2(this._STATE.degradation2) +
      this._drainage(this._STATE.drainage) +
      this._environnement() +
      this._esthetique() +
      this._iri(this._STATE.iri) +
      this._pointCritique(this._STATE.pointCritique) +
      this._securite();

    return { qse: qse, delai: this._cadence(this._STATE.cadence) }
  }

  onSubmit() {
    if (this.form.valid) {
      Swal.fire({
        title: "Enregistrement d'évaluation",
        text: "Voullez-vous enregistrer cette évaluation ?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Enregister",
        cancelButtonText: "Non"
      }).then((result: any) => {
        if (result.value) {
          const sub = this.projetService
            .evaluateProject({
              projectUuid: this.projet.uuid,
              evaluation: Object.assign(this._STATE, this.form.value),
              poids: this._getPoids()
            })
            .subscribe((response) => {
              this.projetService.setProjet(response.data);
              this.form.reset();
              this.modal.close("EVALUATION_ADD");
            });
          this._subs.push(sub);
        }
      });
    }
  }

  onClose() {
    this.form.reset();
    this.modal.close("ferme");
  }
}

const defaultState = {
  accidents: null,
  frequence: null,
  gravite: null,
  cadence: null,
  conformite: null,
  esthetique: null,
  degradation1: null,
  drainage: null,
  pointCritique: null,
  iri: null,
  degradation2: null,
  deflexions: null,
  environnement: null
}
