import { CaracteristiquePlainte } from '@core/models/plainte/caracteristique-plainte';
import { CaracteristiquePlainteService } from '@core/services/plainte/caracteristique-plainte.service';

import {
  FormGroup,
  Validators,
  FormBuilder,
} from '@angular/forms';
// import { Globals } from '@shared/utils/globals';
import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { Plainte } from '@core/models/plainte/plainte';
import { EmitterService } from '@core/services/extra/emitter.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { AgentService } from '@core/services/rh/agent.service';
import { ParService } from '@core/services/indemnisation/par.service';
import { BienService } from '@core/services/indemnisation/bien.service';
import { PlainteService } from '@core/services/plainte/plainte.service';
import { FournisseurService } from '@core/services/tiers/fournisseur.service';
import { Agent } from '@core/models/rh/agent';

@Component({
  selector: 'app-qualification-add',
  templateUrl: './qualification-add.component.html',
  styleUrls: ['./qualification-add.component.scss']
})

export class QualificationAddComponent implements OnInit {
  plainte: Plainte;
  form: FormGroup;
  title: string = '';
  edit: boolean = false;
  submit: boolean = false;
  // required = Globals.required;
  parUuidSelected: any;
  projetSelected: any;
  departementSelected: any;
  directionSelected: any;
  uniteCoordSelected: any;
  categorieSelected: any;
  agents: Agent[];
  caracteristiques: CaracteristiquePlainte[] = [];
  caracteristquesRow: CaracteristiquePlainte[] = [];

  typeStructure = [
    { label: "DIRECTION", value: "DIRECTION", uuid: null },
    { label: "DEPARTEMENT", value: "DEPARTEMENT", uuid: null },
    { label: "UNITÉ DE COORDINATION", value: "UNITE DE COORDINATION", uuid: null },
    { label: "MISSION DE CONTRÔLE", value: "MISSION DE CONTROLE", uuid: null },
    { label: "ENTREPRISE DES TRAVAUX", value: "ENTREPRISE DES TRAVAUX", uuid: null },

  ]
  missions: any[] = [];
  entreprises: any[] = [];
  biens: any[] = [];
  par: any;

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private parService: ParService,
    private bienService: BienService,
    private emitter: EmitterService,
    private agentService: AgentService,
    private plainteService: PlainteService,
    private fournisseurService: FournisseurService,
    private caracteristiquePlainteService: CaracteristiquePlainteService
  ) {
    this.edit = this.plainteService.edit;
    this.plainte = this.plainteService.getPlainte();
    this.title = (!this.edit) ? "Effectuer la qualification de la plainte" : "Modifier la qualification de la plainte Numero " + this.plainte.code;

    // this.caracteristiquePlainteService.getList().subscribe(res => { this.caracteristiques = res; }, error => { });
    // this.fournisseurService.getList(null, null, null, null, 'MISSIONS_CONTROLE').subscribe(res => { this.missions = res; }, error => { });
    // this.fournisseurService.getList(null, null, null, null, 'ENTREPRISE_TRAVAUX').subscribe(res => { this.entreprises = res; }, error => { });
    this.newForm();
    this.f.plainte.setValue(this.plainte.uuid)
  }

  ngOnInit(): void {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      id: [null],
      uuid: [null],
      par: [null],
      agent: [null],
      plainte: [null, [Validators.required]],
      categorie: [null, [Validators.required]],
      structure: [null, [Validators.required]],
      caracteristiques: [null, [Validators.required]],
      bien: [null],
      lie: ['PAR'],
      direction: [null],
      departement: [null],
      unite: [null],
      mission: [null],
      entreprise: [null],
      abonnees: [],
    });
  }

  editForm() {
    if (this.edit) {
      const data = { ...this.plainteService.getPlainte() };
      this.form.patchValue(data);
    }
  }
  setCategorieUuid(uuid) {
    if (uuid) {
      this.f.categorie.setValue(uuid);
    } else {
      this.f.categorie.setValue(null);
    }
  }

  setParUuid(uuid) {
    if (uuid) {
      this.f.par.setValue(uuid);
      this.loadPar(uuid)
      this.loadBien(uuid)
    } else {
      this.f.par.setValue(null);
    }
  }

  loadPar(uuid) {
    // this.parService.getSingle(uuid).subscribe((res: any) => {
    //   this.par = res;
    //   return this.par
    // });
  }

  loadBien(uuid) {
    // this.bienService.getList(uuid).subscribe((res: any) => {
    //   this.biens = res.data;
    //   return this.biens
    // });
  }

  setProjetUuid(uuid) {
    if (uuid) {
      this.f.projet.setValue(uuid);
    } else {
      this.f.projet.setValue(null);
    }
  }
  setDirectionUuid(uuid) {
    if (uuid) {
      this.f.direction.setValue(uuid);
      this.loadAgent('DIRECTION', uuid)
    } else {
      this.f.direction.setValue(null);
    }
  }
  setDepartementUuid(uuid) {
    if (uuid) {
      this.f.departement.setValue(uuid);
      this.loadAgent('DEPARTEMENT', uuid)
    } else {
      this.f.departement.setValue(null);
    }
  }

  setUniteUuid(uuid) {
    if (uuid) {
      this.f.unite.setValue(uuid);
      this.loadAgent('UNITE', uuid)
    } else {
      this.f.unite.setValue(null);
    }
  }

  loadAgent(type, uuid) {
    // this.agents = []
    // if (type === 'DIRECTION') {
    //   this.agentService.getList(uuid).subscribe(res => {
    //     this.agents = res;
    //   }, error => { });
    // } else if (type === 'DEPARTEMENT') {
    //   this.agentService.getList(null, null, null, null, null, null, uuid).subscribe(res => {
    //     this.agents = res;
    //   }, error => { });
    // } else if (type === 'UNITE') {
    //   this.agentService.getList(null, null, null, null, null, uuid).subscribe(res => {
    //     this.agents = res;
    //   }, error => { });
    // }
  }

  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.getRawValue();
      this.plainteService.qualification(form).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            this.emitter.emit({ action: 'PLAINTE_QUALIFACTION', payload: res.data });
          }
          this.emitter.stopLoading();
        },
        error => { });


    } else {
      return;
    }
  }
  // onConfirme() {
  //   var title = "Souhaitez-vous qualifier cette plainte?"
  //   var text = "En qualifiant la plainte, elle sera dirigée vers le processus de traitement correspondant à sa catégorie."
  //   Swal.fire({
  //     title: title,
  //     text: text,
  //     type: 'warning',
  //     showCancelButton: true,
  //     showCloseButton: true,
  //     cancelButtonText: 'Annuler',
  //     confirmButtonText: 'Confirmer <i class="fas fa-check"></i>',
  //     confirmButtonColor: '#1bc943',
  //   }).then((willDelete) => {
  //     if (!willDelete.dismiss) {
  //       this.onSubmit();
  //     }
  //   });
  // }
  onClose() {
    this.form.reset()
    this.modal.close('ferme');
  }
  get f(): any { return this.form.controls; }
}

