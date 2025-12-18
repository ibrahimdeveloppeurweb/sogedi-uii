import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import moment from 'moment';
import { Location } from '@angular/common';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { Globals } from '@core/helpers/globals';
import { AttachementGlobal } from '@core/models/projet/attachement-global';
import { AttachementProjet } from '@core/models/projet/attachement-projet';
import { Constat } from '@core/models/projet/constat';
import { Projet } from '@core/models/projet/projet';
import { DevisQuantitatifService } from '@core/services/dmc/devis-quantitatif.service';
import { AttachementGlobalService } from '@core/services/projet/attachement-global.service';
import { AttachementProjetService } from '@core/services/projet/attachement-projet.service';
import { ConstatMois, ConstatService } from '@core/services/projet/constat.service';
import { ProjetService } from '@core/services/projet/projet.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-attachement-show',
  templateUrl: './attachement-show.component.html',
  styleUrl: './attachement-show.component.scss'
})
export class AttachementShowComponent implements OnInit {
onDelete(arg0: Projet) {
throw new Error('Method not implemented.');
}
  
  file: any
  dq: any;
  code: any;
  titre: any;
  detail: any;
  lotUuid: any;
  extension: any;
  projet: Projet;
  form: FormGroup;
  constat: Constat;
  title: string = "";
  dqeList: any[] = [];
  selectedDqeUUid: any;
  verif: boolean = false;
  viewDque: boolean = false;
  periodiciteRow: any[] = [];
  recapOptions: any[] = [];
  recapTotal:  any[] = [];
  constatMois: ConstatMois[];
  userSession = Globals.user;
  attachement: AttachementProjet;
  theming=GlobalComponent.theming;
  AttachementGlobal: AttachementGlobal;
  detailsCumul: string =
    "QTE EXECUTEES CUMMUL = Qte éxécuté + Sommes de toutes les quantitées exécutées";
  detailsPrcCumul: string =
  "MONTANT HT CUMMUL = Montant attachement actuelle + Montant attachement précédent";
  detailsAttaCumul: string =
  "%CUMMUL EXECUTE= Montant HT Cummul / Montant Marché de base * 100"
  @ViewChild("viewFile", { static: false }) previewFiles: ElementRef;
  @ViewChild("option", { static: false }) previewOptions: ElementRef;
  tasks: any[] = []
  parentsArray: any[] = []

  totalDqe = 0
  totalHT = 0
  totalMontantHT = 0
  totalActuel =  0
  totalCumul = 0
  totalPrcExecute = 0

  montantTotalHTVA = 0;
  montantTotalPrecedent = 0;
  montantTotalActuel = 0;
  montantTotalCumul = 0;
  totalprcCumulExecute = 0;

  constructor(
    public router: Router,
    private location: Location,
    public modale: NgbActiveModal,
    private route: ActivatedRoute,
    private modalService: NgbModal,
    private formBuild: FormBuilder,
    private projetService: ProjetService,
    private constatService: ConstatService,
    private dqService: DevisQuantitatifService,
    private attachementService: AttachementProjetService,
    private attachementGlobalService: AttachementGlobalService

  ) {
    this.constatMois = this.constatService.getConstatMois();
    this.projet = this.projetService.getProjet();
    this.attachementService.show(this.route.snapshot.params['id']).subscribe((res: any) => {
      if (res) {
        this.attachement = res;
        this.code = this.attachement.code;
        this.detail = this.attachement.libelle;
        this.title = "Détails de l'attachement " + this.attachement.numero;
        this.titre = 'Attachement du ' + DateHelperService.getFormatFrenchDate(this.attachement.date);
        this.dqService.index(this.lotUuid).subscribe((res) => {
          this.dqeList = res
        })
      }
      if (this.attachement && this.attachement.folder) {
        this.attachement.folder.files.forEach(item => {
          var file = item.src;
          var ext = file.split('.').pop();
          if (ext === 'docx') {
            this.extension = "Word"
          }
        })
      }
    })
  }

  ngOnInit() {
  }

  goBack() {
    this.location.back()
  }

  edit(row) {
    this.attachementService.edit = true;
    this.attachementService.setAttachement(row);
    this.router.navigate(['/admin/projet/attachement/new/' + row.uuid]);
  }

  show(row) {
    // on recupere le constat qui a la periode de lattachement
    this.constatService.index(this.projet.lot.uuid).subscribe(
      res => {
        if (this.projet && this.projet.nouveau == 'NON') {          
          res.forEach(element => {  

              if(element.formatAttachement == row.periodes[0]) {
                this.constatService.setConstat(row);
                this.projetService.setProjet(this.projet);
                this.constatService.edit = false;
                const url = '/#/admin/projet/constat/show/' + element.uuid;
                window.open(url, '_blank');
              }              
          });
        } else {
          res.forEach(element => {         

            if(element.formatAttachement == row.periodes[0]) {
              this.constatService.setConstat(row);
              this.projetService.setProjet(this.projet);
              this.constatService.edit = false;
              const url = '/#/admin/projet/constat/show/' + element.uuid;
              window.open(url, '_blank');
            }              
        });
        }
      },
      error => { }
    );
  
  }

  print(attachement, item, type?) {
    let itemUuid = (item == null)? null:item.uuid;
    this.attachementService.printer('SHOW', this.userSession.uuid, itemUuid, type, attachement.uuid, itemUuid);
  }
  showFile(file) {
    this.attachementService.setFile(file);
    this.file = this.attachementService.getFile();
    this.attachementService.setAttachement(this.attachement);
    this.modal(this.previewFiles, 'modal-basic-title', 'xl', true, 'static');
  }
  showOption(option, attachement) {
    attachement.optionAttachement = this.returnOption(attachement.optionAttachementFormat)
    let data = this.returnOptionParent(attachement.optionAttachement)
    this.attachementGlobalService.setAttachementItineraire(data);

    this.recapOptions = data
    this.attachementGlobalService.getAttachementItineraire();
    this.modal(this.previewOptions, 'modal-basic-title', 'xl', true, 'static', 'full-screen');
  }
  sendToValidate(row) {
    let title = 'Êtes-vous sur d\'envoyer cet attachement en validation ?'
    Swal.fire({
      title: '',
      text: title,
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="fas fa-paper-plane"></i> Envoyer',
      confirmButtonColor: '#1bc943',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        const data = { uuid: row.uuid };
        this.attachementService.sendToValidate(data).subscribe((res: any) => {
          if (res.status === 'success') {
            Swal.fire('', 'La validation a été éffectuée avec succès !', 'success');
          }
        });
      }
    });
  }



    setDqeUuid(uuid) {
    if (uuid) {
      this.selectedDqeUUid = uuid
      if (!this.edit) {
        this.dqService.show(this.selectedDqeUUid).subscribe((res: any) => {
          if (res) {
            this.dq = res;
            this.f['dqeType'].setValue(res.type)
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
                    cumulQuantite: [item.cumulQuantite],
                    cumulMontant: [item.cumulMontant],
                    cumulQuantiteExecute: [null],
                    cumulMontantHt: [null],
                    prcCumulExecute: [null],
                    attachMontantHT: [null],
                    prcQuantiteExecute: [null],
                    isParent: [item.isParent],
                    isFils: [item.isFils],
                    months: this.formBuild.array([]),
                  })
                )
                this.onPush(item)
              }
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
            cumulQuantite: [item.cumulQuantite],
            cumulMontant: [item.cumulMontant],
            cumulQuantiteExecute: [null],
            cumulMontantHt: [null],
            prcCumulExecute: [null],
            prcQuantiteExecute: [null],
            attachMontantHT: [null],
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
  onSelectItinerairaire() {
    if (this.AttachementGlobal.periodicite === 'MENSUELLE') {
      const itineraire = this.projet.itineraires.filter(item => item.uuid === this.f['itineraire'].value);
      this.f['itineraireLibelle'].setValue(itineraire[0].libelle);
      const data = this.constat.options.filter(itemI => itemI.itineraire.uuid === this.f['itineraire'].value);
      this.viewDque = true;
      this.options.controls.forEach((item) => {
        let verif = data.filter(itemO => itemO.tache.uuid === item.get('uuid').value);
        let cumulOptionQte = 0;
        let cumulMontantHt: any = 0;
        let prcCumulExecute: any = 0;
        let attachMontantHT = 0;
        let cumulOptionMontant = 0;
        let prcQuantiteExecute = 0;
        let cumulQuantiteExecute = 0;
        if (verif[0]) {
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

        attachMontantHT = cumulOptionMontant
        cumulQuantiteExecute = item.get('cumulQuantite').value + cumulOptionQte;
        cumulMontantHt = item.get('cumulMontant').value + cumulOptionMontant;
        if (cumulOptionQte === 0 || (item.get('quantite').value === null || item.get('quantite').value === 0)) {
          prcQuantiteExecute = 0;
        } else {
          prcQuantiteExecute = (item.get('quantite').value * 100) / cumulOptionQte;
        }
        if (cumulMontantHt === 0 || (item.get('quantite').value === null || item.get('quantite').value === 0)) {
          prcCumulExecute = 0;
        } else {
          let val1: any = cumulMontantHt / item.get('quantite').value;
          prcCumulExecute = parseFloat(val1).toFixed(2);
        }

        item.get('cumulMontantHt').setValue(cumulMontantHt)
        item.get('prcCumulExecute').setValue(prcCumulExecute)
        item.get('attachMontantHT').setValue(attachMontantHT)
        item.get('prcQuantiteExecute').setValue(prcQuantiteExecute)
        item.get('cumulQuantiteExecute').setValue(cumulQuantiteExecute)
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
  }

  getOptionChildren(options, uuid) {
    return options.filter((option) => option.optionDevisQuantitatif.parentId === uuid)
  }

  getChildren(options, option) {
    let children = this.getOptionChildren(options, option.optionDevisQuantitatif.uuid)
    if (children && children.length > 0) {
      for (let child of children) {
        children = [...children, ...this.getChildren(options, child)]
      }
    }
    return children
  }

  onSubStringLongName(str: string): any {
    if (str !== null) {
      if (str.length > 35) {
        return str.substring(0, 35) + ' ...';
      } else {
        return str;
      }
    } else {
      return '';
    }
  }

  
  returnCalculData(options) {
    let datas = []
    let data = []
    options.forEach((option) => {
      if (!option.optionDevisQuantitatif.parentId && option.optionDevisQuantitatif.isParent) {
        data.push({
          option: option,
          children: this.getChildren(options, option)
        })
      }
    })

    data.forEach(item => {
      let montantPrecedent = 0
      let montantActuel = 0
      let cumulMontantHt = 0;
      let prcCumulExecute = 0

      // on calcule les information des enfants
      item.children.forEach(element => {
        montantPrecedent += element.optionDevisQuantitatif.montantPrecedent
        montantActuel += element.optionDevisQuantitatif.montantActuel
        cumulMontantHt += element.optionDevisQuantitatif.cumulMontantHt
        prcCumulExecute += element.optionDevisQuantitatif.prcCumulExecute
      });

      item.option.optionDevisQuantitatif.montantPrecedent = montantPrecedent;
      item.option.optionDevisQuantitatif.montantActuel = montantActuel;
      item.option.optionDevisQuantitatif.cumulMontantHt = cumulMontantHt;
      item.option.optionDevisQuantitatif.prcCumulExecute = prcCumulExecute.toFixed(2);
    })
    //on fusinone le tableau
    let mergedArray = data.reduce((accumulator, currentValue) => {
      return accumulator.concat(currentValue.option, ...currentValue.children);
    }, []);

    return mergedArray;
  }
  returnOptionParent(options) {
    let datas = []

    let montantTotal = 0;
    let montantPrecedentTotal = 0;
    let montantTotalActuel = 0;
    let montantTotalCumul = 0;
    let montantPcrExcue:any = 0
    options.forEach(element => {
      let cumulMontant = 0
      let prcCumulExecute: any = 0
       if(element.optionDevisQuantitatif.parentId === null) {
          montantTotal = element.optionDevisQuantitatif.total
          montantPrecedentTotal =  element.optionDevisQuantitatif.montantPrecedent
          montantTotalActuel = element.optionDevisQuantitatif.montantActuel;
          montantTotalCumul = cumulMontant;
          montantPcrExcue = parseFloat(prcCumulExecute).toFixed(2) ;

          if(this.attachement.numero != '01'){
              this.montantTotalPrecedent += element.montantPrecedent;
              this.montantTotalActuel += element.montantActuel;
              this.montantTotalCumul += element.cumulMontantHt;
          }
          else if(this.attachement.numero == '01'){
            this.montantTotalActuel += element.cumulMontantHt;
            this.montantTotalCumul += element.cumulMontantHt;
        }
        this.montantTotalHTVA += element.optionDevisQuantitatif.total;
        datas.push(element)
       }
    });



    this.totalHT = montantTotal
    this.totalMontantHT = montantPrecedentTotal
    this.totalActuel =  montantTotalActuel
    this.totalCumul = montantTotalCumul
    this.totalPrcExecute =  datas.length > 0 && montantPcrExcue > 0 ? montantPcrExcue / datas.length : 0

    this.totalprcCumulExecute =  this.montantTotalHTVA > 0 ? (this.montantTotalPrecedent + this.montantTotalActuel) * 100 / this.montantTotalHTVA : 0;
    return datas;
  }
  returnOption(options) {
    let datas = []
    options.forEach(element => {
          element.optionDevisQuantitatif.prcCumulExecute = parseFloat(element.optionDevisQuantitatif.prcCumulExecute).toFixed(2) ;
          datas.push(element)
    });
    return datas;
  }

  get f() { return this.form.controls; }
  get options() { return this.form.get('options') as FormArray; }
  
  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      windowClass: style,
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => { }, (reason) => { });
  }

}
