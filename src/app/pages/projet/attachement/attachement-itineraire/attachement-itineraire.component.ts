import { Component } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Globals } from '@core/helpers/globals';
import { AttachementGlobal } from '@core/models/projet/attachement-global';
import { Constat } from '@core/models/projet/constat';
import { Projet } from '@core/models/projet/projet';
import { SousProjet } from '@core/models/projet/sous-projet';
import { DevisQuantitatifService } from '@core/services/dmc/devis-quantitatif.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { AttachementGlobalService } from '@core/services/projet/attachement-global.service';
import { ConstatMois, ConstatService } from '@core/services/projet/constat.service';
import { ProjetService } from '@core/services/projet/projet.service';
import { SousProjetService } from '@core/services/projet/sous-projet.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import moment from 'moment';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-attachement-itineraire',
  templateUrl: './attachement-itineraire.component.html',
  styleUrl: './attachement-itineraire.component.scss'
})
export class AttachementItineraireComponent {
  

  currentSection = null
  sectionTotal = 0

  // dq: Dq;
  dq: any;
  lotUuid: any;
  projet: Projet;
  sousProjet: SousProjet;
  showAlert: boolean = false
  form: FormGroup;
  dqSelected: any;
  constat: Constat;
  previousConstat: Constat;
  title: string = '';
  dqeList: any[] = [];
  cautionsAValide: any[] = []
  selectedDqeUUid: any;
  edit: boolean = false;
  verif: boolean = false;
  optionDqeSelected: any;
  submit: boolean = false;
  optionDqeForm: FormGroup;
  viewDque: boolean = false;
  periodiciteRow: any[] = [];
  constatMois: ConstatMois[];
  required = Globals.required;
  AttachementGlobal: AttachementGlobal;
  numero: any = '01';
  periodicites = [
    { label: "MENSUELLE", value: "MENSUELLE" },
    { label: "TRIMESTRIELLE", value: "TRIMESTRIELLE" },
  ]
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

  itinerairesSousProjet: any[] = [];
validation: any;

  constructor(
    public modal: NgbActiveModal,
    private route: ActivatedRoute,
    private formBuild: FormBuilder,
    // private dqService: DqService,
    private emitter: EmitterService,
    private projetService: ProjetService,
    private sousProjetService: SousProjetService,
    private constatService: ConstatService,
    private dqService: DevisQuantitatifService,
    private uploadService: FolderUploadService,
    private attachementGlobalService: AttachementGlobalService,
  ) {
    this.newForm();
    this.edit = this.attachementGlobalService.editItineraire;

    this.sousProjet = this.sousProjetService.getSousProjet();
    if(this.sousProjet !== undefined){
      this.projet = this.sousProjet.projet;
      this.itinerairesSousProjet.push(this.sousProjet.itineraire);
    }
    else{
      this.projet = this.projetService.getProjet();
    }

    this.AttachementGlobal = this.attachementGlobalService.getAttachementglobal();
    this.numero = this.AttachementGlobal.numero;
    this.constat = this.constatService.getConstat();
    this.constatMois = this.constatService.getConstatMois();
    console.log('this.numero',this.numero)
    console.log('this.AttachementGlobal',this.AttachementGlobal)
    if (this.AttachementGlobal) {
      this.f['periodicite'].setValue(this.AttachementGlobal.periodicite);
    }
    this.title = (!this.edit) ? "Ajouter un attachement" : "Modifier l'attachement N°";
    this.lotUuid = this.projet.lot ? this.projet.lot.uuid : null;
    if (!this.edit) {
      this.dqService.index(this.lotUuid).subscribe((res: any) => {
        if (res) {
          this.dq = res[0];
          this.dq.options.forEach(item => {
            if (item.parent === null) {
              this.options.controls.push(
                this.formBuild.group({
                  id: [item.id],
                  uuid: [item.uuid],
                  isSection: [item.parent ? false : true],
                  code: [item.code],
                  designation: [item.libelle],
                  unite: [item.unite],
                  qte: [item.quantite],
                  prix: [item.prix],
                  total: [item.total],
                  months: this.formBuild.array([])
                })
              )
              this.onPush(item)
            }
          });
          console.log(' this.options.controls', this.options.controls)
          if (!this.edit) {
            if (this.AttachementGlobal.periodicite === 'MENSUELLE') {
              this.addOption(1, moment(this.AttachementGlobal.moisTab[0].mois).format('YYYY-MM'));
              this.onChangeMonth(moment(this.AttachementGlobal.moisTab[0].mois).format('YYYY-MM'), 0);
            } else {
              this.addOption(3);
              let i = 0;
              this.periodiciteRow = []
              this.AttachementGlobal.moisTab.forEach((item) => {
                this.periodiciteRow.push({
                  id: i,
                  month: moment(item.mois).format('YYYY-MM')
                })
                this.onChangeMonth(moment(item.mois).format('YYYY-MM'), i);
                i++;
              })
            }
          } else {

          }
        }
      });
    }
    this.dqService.index(this.lotUuid).subscribe((res) => {
      this.dqeList = res
    })
  }

  ngOnInit() {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      itineraireLibelle: [null, [Validators.required]],
      itineraire: [null, [Validators.required]],
      periodicite: ["MENSUELLE", [Validators.required]],
      dqe: [null, [Validators.required]],
      dqeType: [null],
      options: this.formBuild.array([]),
    });
  }
  editForm() {
    if (this.edit) {
      this.AttachementGlobal = this.attachementGlobalService.getAttachementglobal();
      console.log('this.AttachementGlobal',this.AttachementGlobal)
      this.f['uuid'].setValue(this.AttachementGlobal.uuid);
      const data = { ...this.attachementGlobalService.getAttachementItineraire() };
      console.log('data',data)
      console.log('dd',this.AttachementGlobal.uuid)
      this.form.patchValue(data);
      this.f['itineraire'].setValue(data.itineraire);
      this.f['itineraireLibelle'].setValue(data.itineraireLibelle);
      data.options.forEach((item) => {
        var months = this.formBuild.array([]);
        item.months.forEach((x) => {
          return (months as FormArray).push(
            this.formBuild.group({
              id: [x.id],
              uuid: [x.uuid],
              mois: [x.mois],
              montant: [x.montant],
              qte: [x.qte],
            })
          );
        })
        this.options.push(
          this.formBuild.group({
            id: [item.id],
            uuid: [item.uuid],
            isSection: [item.parent ? false : true],
            code: [item.code],
            designation: [item.libelle],
            unite: [item.unite],
            qte: [item.qte],
            prix: [item.prix],
            total: [item.total],

            cumulQuantite: [item.cumulQuantite ?? null],
            montantPrecedent: [item.montantPrecedent ? item.montantPrecedent : null],
            quantiteActuel: [item.quantiteActuel ? item.quantiteActuel : null],
            cumulMontantHt: [item.cumulMontantHt ? item.cumulMontantHt : null],
            prcCumulExecute: [item.prcCumulExecute ? item.prcCumulExecute : null],
            quantitePrecedente: [item.quantitePrecedente ? item.quantitePrecedente : null],
            montantActuel: [item.montantActuel ? item.montantActuel : null],
            isParent: [item.isParent ? item.isParent : null],
            isFils: [item.isisFilsParent ? item.isisFilsParent : null],
            months: months
          })
        );
      })
      if (data.periodicite === 'MENSUELLE') {
        this.periodiciteRow = []
        this.periodiciteRow.push({
          id: 0,
          month: moment(this.AttachementGlobal.moisTab[0].mois).format('YYYY-MM')
        })
        // this.addOption(1, moment(this.AttachementGlobal.moisTab[0].mois).format('YYYY-MM'));
        this.onChangeMonth(moment(this.AttachementGlobal.moisTab[0].mois).format('YYYY-MM'), 0);
      } else {
        this.periodiciteRow = []
        // this.addOption(3);
        let i = 0;
        this.AttachementGlobal.moisTab.forEach((item) => {
          this.periodiciteRow.push({
            id: i,
            month: moment(item.mois).format('YYYY-MM')
          })
          this.onChangeMonth(moment(item.mois).format('YYYY-MM'), i);
          i++;
        })
      }

      this.onSelectItinerairaire();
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
            isSection: [item.parent ? false : true],
            designation: [item.libelle],
            unite: [item.unite],
            qte: [item.quantite],
            prix: [item.prix],
            total: [item.total],
            quantitePrecedente: [item.quantitePrecedente],
            quantiteActuel: [item.quantiteActuel],
            cumulQuantite: [item.cumulQuantite],
            montantPrecedent: [null],
            montantActuel: [null],
            cumulMontantHt: [null],
            prcCumulExecute: [null],
            isParent: [item.isParent],
            isFils: [item.isFils],
            months: this.formBuild.array([])
          })
        )
        this.onPush(item)
      }
    })
  }
  onChangeMonth(value, key) {
    this.options.controls.forEach(item => {
      // @ts-ignore
      item.get('months').controls.forEach((row, i) => {
        if (key === i) {
          row.get('mois').setValue(value)
        }

      });
    })
  }
  onCalcul(item, row) {
    if (row.get('qte').value < item.get('qte').value) {
      var mtn = 0
      mtn = (item.get('prix').value * row.get('qte').value)
      row.get('montant').setValue(mtn)
    } else {
      Swal.fire(
        'Attention !',
        'La quantité exécutée ne doit doit pas être superieur à la quantité de base !',
        'warning'
      );
      row.get('qte').setValue(0)
      row.get('montant').setValue(0)
    }

  }
  addOption(count: number, month?) {
    for (let index = 0; index < count; index++) {
      this.periodiciteRow.push({
        id: index,
        month: month
      })
    }
    this.options.controls.forEach(item => {
      for (let index = 0; index < count; index++) {
        // @ts-ignore
        item.get('months').push(
          this.formBuild.group({
            id: [null],
            uuid: [null],
            mois: [null],
            montant: [0],
            qte: [0],
          })
        )
        // item.get('tot').setValue(item.get('tot').value + )
      }
    });
    this.verif = true
  }
  onDelete() {
    this.periodiciteRow = []
    this.verif = false
    this.options.controls.forEach((item, key) => {
      // @ts-ignore
      item.get('months').controls.forEach((row, i) => {
        // @ts-ignore
        this.options.at(key).get('months').removeAt(i)
      })
    });
  }
  getMonthsControls(item: AbstractControl): AbstractControl[] {
  const months = item.get('months');
  return months instanceof FormArray ? months.controls : [];
}

  onSubmit() {
    this.submit = true;
    console.log('check 9', this.form.getRawValue());
    
    console.log('ddzz',this.AttachementGlobal.uuid)
     if (this.form.valid && this.showAlert == true) {
      Swal.fire({
        title: "Enregistrement de l'attachement",
        text: "Voulez-vous continuer à enregistrer malgré les conditions non remplies du devis quantitatif énuméré ci-dessus?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Enregister",
        cancelButtonText: "Non"
      }).then((result: any) => {
        if (result.value) {
          const form = {
            code: 200,
            data: this.form.getRawValue()
          }
          this.modal.close(form);
          this.modal.dismiss();
        }
      });
    }else {
      if (this.form.valid) {
        const form = {
          code: 200,
          data: this.form.getRawValue()
        }
        this.modal.close(form);
        this.modal.dismiss();
      } else {
        return;
      }
    }

  }
  onClose() {
    this.form.reset()
    this.modal.close('ferme');
  }

  onSubStringLongName(str): any {
    if (str !== null) {
      if (str.length > 28) {
        return str.substring(0, 20) + ' ...';
      } else {
        return str;
      }
    } else {
      return '';
    }
  }
  onSelectItinerairaire() {
    let itemArray = [];
    if (this.AttachementGlobal.periodicite === 'MENSUELLE') {
      let itineraire;
      if(this.sousProjet === undefined)
      {
        itineraire = this.projet.itineraires.filter(item => item.uuid === this.f['itineraire'].value);
      }
      else
      {
        itineraire = this.itinerairesSousProjet.filter(item => item.uuid === this.f['itineraire'].value);
      }
      this.f['itineraireLibelle'].setValue(itineraire[0].libelle);
      this.f['uuid'].setValue(this.AttachementGlobal.uuid);

      const data = this.constat.options.filter(itemI => itemI.itineraire.uuid === this.f['itineraire'].value);

      console.clear();
      this.viewDque = true;
      this.options.controls.forEach((item) => {
        let verif = data.filter(itemO => itemO.tache.uuid === item.get('uuid').value);
        let cumulOptionQte = 0;
        let cumulMontantHt = 0;
        let prcCumulExecute = 0;
        let cumulOptionMontant = 0;
        let montantPrecedent = 0;
        let montantActuel = 0;

        if (verif[0]) {
          itemArray.push(verif[0]);
          //@ts-ignore
          item.get('months').controls.forEach((row) => {
            row.get('qte').setValue(verif[0].quantite);
            row.get('montant').setValue((verif[0].quantite) * (verif[0].tache.prix));
            cumulOptionQte += row.get('qte').value;
            cumulOptionMontant += row.get('montant').value;
          })
        } else {
          //@ts-ignore
          item.get('months').controls.forEach((row) => {
            row.get('qte').setValue(0)
            row.get('montant').setValue(0)
            cumulOptionQte = 0;
            cumulOptionMontant = 0;
          })
        }
        montantPrecedent = item.get('quantitePrecedente').value * item.get('qte').value * item.get('prix').value;
        montantActuel = item.get('quantiteActuel').value * item.get('qte').value * item.get('prix').value;
        // cumulMontantHt = item.get('montantPrecedent').value + item.get('montantActuel').value; 
        cumulMontantHt = montantPrecedent + montantActuel;

        if (cumulMontantHt === 0 || (item.get('qte').value === null || item.get('qte').value === 0)) {
          prcCumulExecute = 0;
        } else {
          console.log('cumulMontantHt[0', cumulMontantHt)
          console.log('prcC', item.get('qte').value)

          prcCumulExecute = cumulMontantHt / item.get('qte').value;
          console.log('prcCumulExecute', prcCumulExecute)

        }

        if(verif[0]){

          console.log('item.value.cumulQuantite',item.value.cumulQuantite)
          item.get('quantitePrecedente').setValue(item.value.quantitePrecedente)
          item.get('quantiteActuel').setValue(item.value.quantiteActuel)
          item.get('cumulQuantite').setValue(item.value.cumulQuantite)

          item.get('montantPrecedent').setValue(item.value.prix ? item.value.quantitePrecedente * item.value.prix : 0)      
          item.get('montantActuel').setValue(item.value.prix &&  item.value.quantiteActuel  ? item.value.quantiteActuel * item.value.prix : 0)
          item.get('cumulMontantHt').setValue(item.value.prix  && item.value.quantiteActuel ? (item.value.quantitePrecedente * item.value.prix) + (item.value.quantiteActuel * item.value.prix ): 0)          
         
          item.get('prcCumulExecute').setValue(cumulMontantHt ?  item.value.cumulQuantite * 100 : 0)
          console.log('tem.get', item.get('prcCumulExecute').value)
          console.log('tem.get', item.value.cumulQuantite * 100)

          // item.get('quantitePrecedente').setValue(0)
          // item.get('quantiteActuel').setValue(verif[0].quantite)
          // item.get('cumulQuantite').setValue(0)

          // item.get('montantPrecedent').setValue(0)
          // item.get('montantActuel').setValue(item.get('quantiteActuel').value * item.get('prix').value)
          // item.get('cumulMontantHt').setValue(0)
        }
        else{
          item.get('quantitePrecedente').setValue(0)
          item.get('quantiteActuel').setValue(0)
          item.get('cumulQuantite').setValue(0)

          item.get('montantPrecedent').setValue(0)
          item.get('montantActuel').setValue(0)
          item.get('cumulMontantHt').setValue(0)
          
          item.get('cumulMontantHt').setValue(0)
          item.get('prcCumulExecute').setValue(0)
        }



        // item.get('cumulMontantHt').setValue(cumulMontantHt)
        // item.get('prcCumulExecute').setValue(prcCumulExecute)
        //itemArray.push(item);
      })
    } else {
      this.constatMois.forEach((constatMois, index) => {
        const itineraire = this.projet.itineraires.filter(item => item.uuid === this.f['itineraire'].value);
        this.f['itineraireLibelle'].setValue(itineraire[0].libelle);
        const data = constatMois.constat == undefined ? [] : constatMois.constat.options.filter(itemI => itemI.itineraire.uuid === this.f['itineraire'].value);
        this.viewDque = true;
        this.options.controls.forEach((item) => {
          let verif = data.filter(itemO => itemO.tache.uuid === item.get('uuid').value);
          if (verif[0]) {
            //@ts-ignore
            item.get('months').controls.forEach(row => {
              if (row.get('mois').value === constatMois.mois) {
                row.get('qte').setValue(verif[0].quantite);
                row.get('montant').setValue((verif[0].quantite) * (verif[0].tache.prix));
              }
            });

          } else {
            // //@ts-ignore
            // item.get('months').controls.forEach(row => {
            //   row.get('qte').setValue(0);
            //   row.get('montant').setValue(0);
            // });
          }
        })
      })
    }

    console.log('check 2 this.options', this.options);
    console.log('check 3 itemArray', itemArray);
  }

  setDqeUuid(uuid) {
    if (uuid) {
      this.selectedDqeUUid = uuid
      if (!this.edit) {
        this.cautionsAValide = []
        this.dqService.show(this.selectedDqeUUid).subscribe((res: any) => {
          if (res) {
            this.dq = res;

            this.f['dqeType'].setValue(res.type)
            if(res.cautionsValidity) {
              const cautionsArray = Object.entries(res.cautionsValidity);
              for (let i = 0; i < cautionsArray.length; i++) {
                if(cautionsArray[i][1]['status'] == false) {
                  this.showAlert = true
                  this.cautionsAValide.push(cautionsArray[i][1]['libelle']);
                }
              }
            }

            this.dq.options.forEach(item => {
              this.options.controls.push(
                this.formBuild.group({
                  id: [item.id],
                  uuid: [item.uuid],
                  isSection: [item.parent ? false : true],
                  code: [item.code],
                  designation: [item.libelle],
                  unite: [item.unite],
                  qte: [item.quantite],
                  prix: [item.prix],
                  total: [item.total],
                  quantitePrecedente: [item.quantitePrecedente],
                  quantiteActuel: [item.quantiteActuel ? item.quantiteActuel : 0 ],
                  // quantiteActuel: [null],
                  cumulQuantite: [item.quantitePrecedente && item.quantiteActuel  ? (item.quantitePrecedente + item.quantiteActuel ) :0],
                  // cumulQuantite: [null],
                  montantPrecedent: [null],
                  montantActuel: [null],
                  cumulMontantHt: [null],
                  prcCumulExecute: [null],
                  isParent: [item.isParent],
                  isFils: [item.isFils],
                  months: this.formBuild.array([]),
                })
              )
              console.log('options', this.options)
              this.onPush(item)
            });
            if (!this.edit) {
              if (this.AttachementGlobal.periodicite === 'MENSUELLE') {
                this.addOption(1, moment(this.AttachementGlobal.moisTab[0].mois).format('YYYY-MM'));
                this.onChangeMonth(moment(this.AttachementGlobal.moisTab[0].mois).format('YYYY-MM'), 0);
              } else {
                this.addOption(3);
                let i = 0;
                this.periodiciteRow = []
                this.AttachementGlobal.moisTab.forEach((item) => {
                  this.periodiciteRow.push({
                    id: i,
                    month: moment(item.mois).format('YYYY-MM')
                  })
                  this.onChangeMonth(moment(item.mois).format('YYYY-MM'), i);
                  i++;
                })
              }
            } else {

            }
          }
        });
      }
    }
  }

  onReturnLibelle(value) {
    if (value === 'ENTREPRISE_TRAVAUX') {
      return 'EXECUTION'
    } else if (value === 'MISSION_CONTROLE') {
      return 'MISSION'
    } else if (value === 'BUREAU_ETUDE') {
      return 'BUREAU D\'ETUDE'
    } else {
      return 'N/A'
    }
  }
  get f() { return this.form.controls; }
  get options() { return this.form.get('options') as FormArray; }
}

