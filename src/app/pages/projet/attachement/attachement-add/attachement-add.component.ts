import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';

import moment from 'moment';
import Swal from 'sweetalert2';
import { Dq } from '@core/models/dmc/dq';
import { Constat } from '@core/models/projet/constat';
import { Projet } from '@core/models/projet/projet';
import { SousProjet } from '@core/models/projet/sous-projet';
import { DqService } from '@core/services/dmc/dq.service';
import { BsLocaleService } from 'ngx-bootstrap/datepicker';
import { GlobalComponent } from 'src/app/global-component';
import { EmitterService } from '@core/services/extra/emitter.service';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AttachementGlobalService } from '@core/services/projet/attachement-global.service';
import { AttachementProjetService } from '@core/services/projet/attachement-projet.service';
import { ConstatMois, ConstatService } from '@core/services/projet/constat.service';
import { ProjetService } from '@core/services/projet/projet.service';
import { SousProjetService } from '@core/services/projet/sous-projet.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AttachementItineraireComponent } from '../attachement-itineraire/attachement-itineraire.component';

@Component({
  selector: 'app-attachement-add',
  templateUrl: './attachement-add.component.html',
  styleUrl: './attachement-add.component.scss'
})
export class AttachementAddComponent {
  
    form: FormGroup;
    localitesForm: FormGroup;
    itineraireForm: FormGroup;
  
    toast = GlobalComponent.Toast;
    theming = GlobalComponent.theming;
    validation = GlobalComponent.validation;
    isLoading: boolean = false;
  dq: Dq;
  dqSelected: any;
  title: string = "";
  periodes: any[] = [];
  edit: boolean = false;
  optionDqeSelected: any;
  verif: boolean = false;
  submit: boolean = false;
  optionDqeForm: FormGroup;
  isHidden: boolean = false;
  periodiciteRow: any[] = [];
  attachemennt: any;
  montantN = 0
  montantPrecedent = 0
  montantCumul = 0
  periodicites = [
    { label: "MENSUELLE", value: "MENSUELLE" },
    { label: "TRIMESTRIELLE", value: "TRIMESTRIELLE" }
  ];
  mois = [
    { label: "Janvier", value: "Janvier" },
    { label: "Février", value: "Fevrier" },
    { label: "Mars", value: "Mars" },
    { label: "Avril", value: "Avril" },
    { label: "Mai", value: "Mai" },
    { label: "Juin", value: "Juin" },
    { label: "Juillet", value: "Juillet" },
    { label: "Aôut", value: "Aout" },
    { label: "Septembre", value: "Septembre" },
    { label: "Octobre", value: "Octobre" },
    { label: "Novembre", value: "Novembre" },
    { label: "Décembre", value: "Decembre" }
  ];

    projet: Projet;
    sousProjet: SousProjet;
    constats: Constat;
    constatMois: ConstatMois = {
    constat: undefined,
    mois: ""
  };

   constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private dqService: DqService,
    private location: Location,
    private modalService: NgbModal,
    private attachementService: AttachementProjetService,
    private projetService: ProjetService,
    private sousProjetService: SousProjetService,
    private emitter: EmitterService,
    private route: ActivatedRoute,
    private constatService: ConstatService,
    private attachementGlobalService: AttachementGlobalService,
    private localeService: BsLocaleService
  ) {
    this.localeService.use("fr");
    this.edit = this.attachementService.edit;
    this.attachemennt = this.attachementService.getAttachement();
    console.log('this.attachemennt', this.attachemennt);
    this.loadProjetData();

    this.newForm();
    this.setSousProjet();
  }
 loadProjetData(): void {
    if (this.sousProjet) {
      this.projet = this.sousProjet.projet;
      this.setSousProjet();
      this.editForm(); 
    } else {
      const projetId = this.edit 
        ? this.attachemennt?.devisQuantitatif?.lot?.projet?.uuid 
        : this.route.snapshot.params['id'];
      
      if (projetId) {
        this.projetService.show(projetId)
          .subscribe({
            next: (res: any) => {
              if (res?.data) {
                this.projet = res.data;
                this.title = this.edit 
                  ? `Modifier l'attachement N° ${this.attachemennt?.numero}` 
                  : `Ajouter un attachement - ${this.projet.libelle}`;
                
                this.editForm(); 
              }
            },
            error: (error) => {
              console.error('Erreur chargement projet:', error);
            }
          });
      }
    }
  }

  ngOnInit() {
  }

  onOpenCalendar(container) {
    container.monthSelectHandler = (event: any): void => {
      container._store.dispatch(container._actions.select(event.date));
    };
    container.setViewMode("year");
  }
  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      numero: [null, [Validators.min(0)]],
      date: [null, [Validators.required]],
      montantN: [this.montantN],
      montantPrecedent: [this.montantPrecedent],
      montantCumul: [this.montantCumul],
      dqe: [this.montantCumul],
      periodicite: ["MENSUELLE", [Validators.required]],
      periode: [this.periodes],
      moisTab: this.formBuild.array([
        this.formBuild.group({
          id: [null],
          uuid: [null],
          mois: [null, [Validators.required]],
          index: [null],
          etat: [false]
        })
      ]),
      projet: ["null"],
      sousProjet: [null],
      attachements: this.formBuild.array([]),
      options: this.formBuild.array([])
    });
  }
  editForm() {
  if (this.edit) {
    const data = { ...this.attachementService.getAttachement() };
    console.log("Données récupérées :", data); // debug
    
    data.date = data.date ? DateHelperService.getFormatFrenchDateTime(data.date) : null;
    this.form.patchValue(data);
  }
}
  onEditAttachementItineraire(row) {
    this.attachementGlobalService.editItineraire = true;
    const form = { ...this.form.getRawValue() };
    this.attachementGlobalService.setAttachementglobal(this.form.getRawValue());
    this.attachementGlobalService.setAttachementItineraire(row.itineraire);
    this.projetService.setProjet(this.projet);
    this.modalBs(
      AttachementItineraireComponent,
      "modal-basic-title",
      "xl",
      true,
      "static",
      "full-screen"
    );
  }

  addAttachement() {
    const form = { ...this.form.getRawValue() };
    console.log('Attachement global', form);
    this.attachementGlobalService.editItineraire = false;
    this.attachementGlobalService.setAttachementglobal(form);
    this.modalService.dismissAll();
    this.projetService.setProjet(this.projet);
    this.sousProjetService.setSousProjet(this.sousProjet);
    this.modalBs(
      AttachementItineraireComponent,
      "modal-basic-title",
      "xl",
      true,
      "static",
      "full-screen"
    );
  }
  
  setDqeUuid(uuid) {
    if (uuid) {
      this.f['dq'].setValue(uuid);
      this.loadDqe(uuid);
    } else {
      this.dq = null;
    }
  }

  setSousProjet(){
    if (this.sousProjet !== undefined) {
      this.f['sousProjet'].setValue(this.sousProjet.uuid);
    }
  }

  onClose() {
    this.form.reset();
    this.modal.close("ferme");
  }
  onSelectMonth() {
    if (this.f['periodicite'].value === "MENSUELLE") {
      this.moisTab.controls = [];
      this.moisTab.push(
        this.formBuild.group({
          id: [null],
          uuid: [null],
          mois: [null, [Validators.required]],
          index: [null],
          etat: [false]
        })
      );
    } else if (this.f['periodicite'].value === "TRIMESTRIELLE") {
      this.moisTab.controls = [];

      for (let i = 0; i < 3; i++) {
        this.moisTab.push(
          this.formBuild.group({
            id: [null],
            uuid: [null],
            mois: [null, [Validators.required]],
            index: [null],
            etat: [i === 0 ? false : true]
          })
        );
      }
    }

    this.onSelectDate(null);
  }
  onCalculMontantExecute(option) {
    let montantExecute = 0;
    option.forEach(item => {
      item.months.forEach(itemMonth => {
        montantExecute += itemMonth.montant;
      });
    });
    return montantExecute;
  }
  onCalculMontantDeBase(option) {
    let montantDeBase = 0;
    option.forEach(item => {
      montantDeBase += item.total;
    });
    return montantDeBase;
  }
  onDeleteAttachementItineraire(itineraire) {
    this.attachements.removeAt(
      this.attachements.value.findIndex(
        item => item.itineraire.itineraire === itineraire
      )
    );
  }
  loadDqe(uuid) {
    if (uuid) {
      this.dqService.show(uuid).subscribe(
        res => {
          if (res) {
            this.dq = res;
            res.options.forEach(item => {
              if (item.parent === null) {
                this.options.controls.push(
                  this.formBuild.group({
                    id: [item.id],
                    uuid: [item.uuid],
                    code: [item.code],
                    isSection: [item.isSection],
                    designation: [item.designation],
                    unite: [item.unite],
                    qte: [item.quantite],
                    prix: [item.prix],
                    total: [item.total],
                    months: this.formBuild.array([])
                  })
                );
                this.onPush(item);
              }
            });
          }
        },
        error => { }
      );
    }
  }
  onPush(row: any) {
    this.dq.options.forEach((item: any) => {
      if (item.parent && item.parent.uuid === row.uuid) {
        this.options.controls.push(
          this.formBuild.group({
            id: [item.id],
            uuid: [item.uuid],
            code: [item.code],
            isSection: [item.isSection],
            designation: [item.designation],
            unite: [item.unite],
            qte: [item.quantite],
            prix: [item.prix],
            total: [item.total],
            months: this.formBuild.array([])
          })
        );
        this.onPush(item);
      }
    });
  }
  onChangeMonth(value, key) {
    this.options.controls.forEach(item => {
      // @ts-ignore
      item.get("months").controls.forEach((row, i) => {
        if (key === i) {
          row.get("mois").setValue(value);
        }
      });
    });
  }
  onCalcul(item, row) {
    var mtn = 0;
    mtn = item.get("prix").value * row.get("qte").value;
    row.get("montant").setValue(mtn);
  }
  addOption(count: number) {
    for (let index = 0; index < count; index++) {
      this.periodiciteRow.push({
        id: index
      });
    }
    this.options.controls.forEach(item => {
      for (let index = 0; index < count; index++) {
        // @ts-ignore
        item.get("months").push(
          this.formBuild.group({
            id: [null],
            uuid: [null],
            mois: [null],
            montant: [0],
            qte: [0]
          })
        );
      }
    });
    this.verif = true;
  }
  onDelete() {
    this.periodiciteRow = [];
    this.verif = false;
    this.options.controls.forEach((item, key) => {
      // @ts-ignore
      item.get("months").controls.forEach((row, i) => {
        // @ts-ignore
        this.options.at(key).get("months").removeAt(i);
      });
    });
  }

  onSubmit() {
    this.submit = true;
    this.f['projet'].setValue(this.projet.uuid);
    

    this.f['periode'].setValue(this.periodes)
    const form = { ...this.form.getRawValue() };
    var formData = new FormData()
    formData.append("data", JSON.stringify(form))
    if (this.form.valid) {
      this.attachementService.add(formData).subscribe(
        res => {
          if (res.status === "success") {
            this.modal.dismiss();
            this.goBack();
            this.modal.close("ferme");
            if (this.form.value.uuid) {
              this.emitter.emit({
                action: "ATTACHEMENT_UPDATED",
                payload: res.data
              });
            } else {
              this.emitter.emit({
                action: "ATTACHEMENT_ADD",
                payload: res.data
              });
            }
          }
          this.emitter.stopLoading();
        },
        error => { }
      );
    } else {
      return;
    }
  }

  goBack() {
    this.location.back();

  }

  get f() {
    return this.form.controls;
  }
  get options() {
    return this.form.get("options") as FormArray;
  }
  get moisTab() {
    return this.form.get("moisTab") as FormArray;
  }
  get attachements() {
    return this.form.get("attachements") as FormArray;
  }

  modalBs(component, type, size, center, backdrop, style?) {
    this.modalService
      .open(component, {
        windowClass: style,
        ariaLabelledBy: type,
        size: size,
        centered: center,
        backdrop: backdrop
      })
      .result.then(
        result => {
          if (result.code === 200) {
            let selectedDqe = this.projet.devis.filter(item => item.type === result.data.dqeType).find(item => true);

            if (selectedDqe != null && selectedDqe.attachements.length > 0) {
              this.f['dqe'].setValue(result.data.dqe)
              let lastAttachement = selectedDqe.attachements[selectedDqe.attachements.length - 1];
              this.montantPrecedent = lastAttachement.montant
              this.f['montantPrecedent'].setValue(this.montantPrecedent)
            }


            this.montantCumul = 0
            let totalAttachements = 0
            for (let index = 0; index < selectedDqe.attachements.length; index++) {
              const attachement = selectedDqe.attachements[index];
              totalAttachements += attachement.montant
            }
            this.f['montantN'].setValue(this.montantN)

            const existeDonne = this.attachements.value.filter(
              item => item.itineraire.itineraire === result.data.itineraire
            );
            if (existeDonne.length > 0) {
              this.attachements.removeAt(
                this.attachements.value.findIndex(
                  item => item.itineraire.itineraire === result.data.itineraire
                )
              );
              this.attachements.push(
                this.formBuild.group({
                  itineraire: [result.data]
                })
              );
            } else {
              this.attachements.push(
                this.formBuild.group({
                  itineraire: [result.data]
                })
              );
            }

            let attachements = this.attachements.value
            this.montantN = 0
            for (let index = 0; index < attachements.length; index++) {
              const attachement = attachements[index];
              this.montantN += this.onCalculMontantExecute(attachement.itineraire.options)
            }
            this.f['montantN'].setValue(this.montantN)
            this.f['montantCumul'].setValue(totalAttachements + this.montantN)
          }
        },
        reason => { }
      );
  }

  onSelectMounth(items) {
    console.log('check 4');
    if (this.f['periodicite'].value === "TRIMESTRIELLE") {
      let index = 1;
      this.constatService.constatMois = [];
      this.periodes = [];
      this.moisTab.controls.forEach(item => {
        if (item.get("etat").value !== false) {
          const mois = moment(items.get("mois").value).add(index, "M");
          item.get("mois").setValue(mois.toDate());
          index = index + 1;
          this.periodes.push(mois.format("YYYY-MM-DD"));
          this.constatService
            .index(this.projet.lot.uuid, mois.format("YYYY-MM-DD"))
            .subscribe(
              res => {
                if (res.length > 0) {
                  this.constatService.addConstatMois({
                    constat: res[0],
                    mois: mois.format("YYYY-MM")
                  });
                  this.isHidden = true
                } else {
                  this.isHidden = false;
                  Swal.fire(
                    "OUPS !",
                    "Aucun constat trouvé pour la période sélectionnée !",
                    "warning"
                  );
                }
              },
              error => { }
            );
        } else {
          item.get("mois").setValue(moment(items.get("mois").value).toDate());
          this.periodes.push(
            moment(items.get("mois").value).format("YYYY-MM-DD")
          );
          this.constatService
            .index(
              this.projet.lot.uuid,
              moment(items.get("mois").value).format("YYYY-MM-DD")
            )
            .subscribe(
              res => {
                if (res.length > 0) {
                  this.constatService.addConstatMois({
                    constat: res[0],
                    mois: moment(items.get("mois").value).format("YYYY-MM")
                  });
                  this.isHidden = true;
                } else {
                  this.isHidden = false;
                  Swal.fire(
                    "OUPS !",
                    "Aucun constat trouvé pour la période sélectionnée !",
                    "warning"
                  );
                }
              },
              error => { }
            );
        }
      });
    } else if (this.f['periodicite'].value === "MENSUELLE") {
      if (items.get("mois").value) {
        console.log('check 5');
        this.periodes = []
        this.periodes.push(
          moment(items.get("mois").value).format("YYYY-MM-DD")
        );
        this.constatService
          .index(
            this.projet.lot.uuid,
            moment(items.get("mois").value).format("YYYY-MM-DD")
          )
          .subscribe(
            res => {
              console.log('check 6');
              if (res.length > 0) {
                console.log('check 7', res);
                this.constats = res[0];
                this.constatService.setConstat(this.constats);
                this.isHidden = true
                console.log('check 8', this.constats);
              } else {
                console.log('check 8', res);
                this.isHidden = false;
                Swal.fire(
                  "OUPS !",
                  "Aucun constat trouvé pour la période sélectionnée !",
                  "warning"
                );
              }
            },
            error => { }
          );
      }
    }
  }
  onSelectDate(value: any) {
    console.clear();
    console.log('Check 1', value);
    const firstMonth = this.moisTab.value.length > 0 ? (this.moisTab.at(0) as FormGroup) : null;
    let date = this.f["date"].value;
    let month = firstMonth ? firstMonth.controls["mois"].value : null;
    console.log(month)

    if (date && month) {
      console.log('check 2');
      const Date = moment(date, 'DD-MM-YYYY');
      const Month = moment(month);
      let isValid = moment(Month).isBefore(Date);

      if (!isValid) {
        (this.moisTab.at(0) as FormGroup).patchValue({ mois: null });
        Swal.fire(
          "OUPS !",
          `<p>La date ne doit pas être supérieure à <strong>${moment(date, 'DD-MM-YYYY').format('MMMM YYYY')}</strong></p>`,
          "warning"
        );
      } else {
        console.log('check 3');
        if (value) {
          console.log('check 4');
          this.onSelectMounth(value);
        }
      }
    }
  }

  checkEtatConstat(constat: Constat) {
    let result;
    if (constat.etat == 'BROUILLON' || constat.etat == 'ATTENTE') {
      console.log('Constat res BROUILLON', constat);
      Swal.fire(
        "OUPS !",
        "Impossible de faire un attachement pour un constat non validé !",
        "warning"
      );
      result = false;
    }
    else if (constat.etat == 'REJETE') {
      console.log('Constat res REJETE', constat);
      Swal.fire(
        "OUPS !",
        "Impossible de faire un attachement pour un constat rejeté !",
        "warning"
      );
      result = false;
    }
    return result;
  }

}
