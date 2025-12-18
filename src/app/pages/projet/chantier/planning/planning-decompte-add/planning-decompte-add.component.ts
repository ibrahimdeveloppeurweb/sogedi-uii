import { Component, Input, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { DevisQuantitatifService } from '@core/services/dmc/devis-quantitatif.service';
import { LotService } from '@core/services/dmc/lot.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { PlanningDecompteService } from '@core/services/projet/planning-decompte.service';
import { ProjetService } from '@core/services/projet/projet.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-planning-decompte-add',
  templateUrl: './planning-decompte-add.component.html',
  styleUrl: './planning-decompte-add.component.scss'
})
export class PlanningDecompteAddComponent implements OnInit {
  title: string = '';
  form: FormGroup;
  planningDecompte: any
  edit: boolean = false;
  submit: boolean = false;
  minDateValue: Date;
  maxDateValue: Date;  
  dqeList: any[] = []
  itineraireList: any[] = []
  dqe: any
  lot: any
  lineaireRealise= 0
  theming=GlobalComponent.theming
  decompteTotal = 0
  @Input() projet: any;

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private uploadService: FolderUploadService,
    private dqService:  DevisQuantitatifService,
    private planningDecompteService: PlanningDecompteService,
    private lotService: LotService,
    private projetService: ProjetService,
  ) {
    this.edit = this.planningDecompteService.edit;
    this.projet = this.projetService.getProjet()
    console.log('projet',this.projet)
    this.planningDecompte =  this.planningDecompteService.getPlannningDecompte()
    this.title = (!this.edit) ? "Ajouter un planning d'avancement" : "Modifier le planning d'avancement";
    this.lot = this.lotService.getLot()
    this.dqService.index(this.lot).subscribe((res) => {
      console.log(res)
      if (res) {
        this.dqeList = res
      }
    })
    this.newForm();
  }

  ngOnInit() {
    this.editForm();
  }
  getProjets() {
    this.projet = [];
    this.projetService.index(null, null).subscribe((res) => {
      if(res) {
        this.projet = res;
      } 
    }, error => { });
  }

  newForm() {
    this.form = this.formBuild.group({
      id: [null],
      uuid: [null],
      dateP: [null, [Validators.required]],
      etat: [null],
      projetUuid: [this.projet ? this.projet.uuid : null],
      optionsLineaire: this.formBuild.array(this.itemOptionLineaire()),
      optionsDecmpte: this.formBuild.array(this.itemOptionDecompte()),
      optionsTep: this.formBuild.array(this.itemOptionTep()),
      optionsTcb: this.formBuild.array(this.itemOptionTcb()),  
      deletedP: this.formBuild.array([]),
      deletedTeP: this.formBuild.array([]),
      deletedDec: this.formBuild.array([]),
      deletedTcb: this.formBuild.array([]),     
    })
  }
  editForm() {
    if (this.edit) {
      const data = {...this.planningDecompteService.getPlannningDecompte()}      
      const dateDebut =  DateHelperService.getFormatFrenchDate(data.dateD);
      const dateFin = DateHelperService.getFormatFrenchDate(data.dateF);
      const plageDates = `${dateDebut} - ${dateFin}`;    
      data.dateP = plageDates
      this.form.patchValue(data)

      data.optionTcbs.forEach(element => {
        let dateDebutT =  DateHelperService.getFormatFrenchDate(element.dateD);
        let dateFinT = DateHelperService.getFormatFrenchDate(element.dateF);
        const dateOt = `${dateDebutT} - ${dateFinT}`;            
        this.optionsTcb.push(
          this.formBuild.group({
            uuid: [element.uuid],
            id: [null],
            itineraire: [element.itineraire.uuid, [Validators.required]],
            date: [dateOt, [Validators.required]],
            taux: [element.taux, [Validators.required]],
          })
        );
      });

      data.optionTeps.forEach(element => {
        let dateDebutT =  DateHelperService.getFormatFrenchDate(element.dateD);
        let dateFinT = DateHelperService.getFormatFrenchDate(element.dateF);
        const dateOte = `${dateDebutT} - ${dateFinT}`;      
        this.optionsTep.push(
          this.formBuild.group({
            uuid: [element.uuid],
            id: [null],
            itineraire: [element.itineraire.uuid, [Validators.required]],
            date: [dateOte, [Validators.required]],
            taux: [element.taux, [Validators.required]],
          })
        );
      });
    
      data.optionLineaires.forEach(element => {  
        let dateDebutT =  DateHelperService.getFormatFrenchDate(element.dateD);
        let dateFinT = DateHelperService.getFormatFrenchDate(element.dateF);
        const dateOp = `${dateDebutT} - ${dateFinT}`;      
        this.optionsLineaire.push(
          this.formBuild.group({
            uuid: [element.uuid],
            id: [null],
            itineraire: [element.itineraire.uuid, [Validators.required]],
            date: [dateOp ,[Validators.required]],
            distance: [element.distance, [Validators.required]],
          })
        );
      });

      data.decomptePs.forEach(element => {          
        let dateOp = DateHelperService.getFormatFrenchDate(element.dateP);
        this.optionsDecmpte.push(
          this.formBuild.group({
            uuid: [element.uuid],
            id: [null],
            dqe:[element.devisQuantitatif.uuid],
            numero: [element.numero],
            montantP: [element.montantP, [Validators.required]],
            dateP: [dateOp ,[Validators.required]],
            distance: [element.distance, [Validators.required]],
          })
        );
      });
      
    }
  }
  setDqeUuid(uuid,index) {    
    if (uuid) {
      const optionsDecmpte = this.form.get('optionsDecmpte') as FormArray;
      optionsDecmpte.at(index).get('dqe').setValue(uuid);
      this.onLoadDqe(uuid,index)
    } else {
      this.dqe = null
      const optionsDecmpte = this.form.get('optionsDecmpte') as FormArray;
      optionsDecmpte.at(index).get('dqe').setValue(null);
    }
  }
 
onDateChange(event: any) {
  if (event && event.length > 0) {
    this.minDateValue = event[0];
    this.maxDateValue = event[1];    
  } else {    
    console.error("L'événement est null ou undefined.");
  }  
}
  onLoadDqe(uuid,index) {
    this.dqService.show(uuid).subscribe((res: any) => {
      if (res) { 
        this.dqe = res;
        let planningDecomptes = this.dqe.planningDecomptes
        this.planningDecompteService.index(this.dqe.uuid).subscribe((res) => {
          if (res) {
            const optionsDecmpte = this.form.get('optionsDecmpte') as FormArray;
            optionsDecmpte.at(index).get('numero').setValue(res.length + 1 + index);
          }
        })
        // this.onChangeDate()
      }
    });
  }  
  itemOptionDecompte(): FormGroup[] {
    const arr: any[] = [];
    if (!this.edit) {
      arr.push(
        this.formBuild.group({
          uuid: [null],
          dqe: [null, [Validators.required]],
          numero: [null],
          montantP: [null, [Validators.required]],
          dateP: [null, [Validators.required]],
        })
      )
    }
    return arr
  }
  itemOptionTep(): FormGroup[] {
    const arr: any[] = [];
    if (!this.edit) {
      arr.push(
        this.formBuild.group({
          uuid: [null],
          id: [null],
          itineraire: [null],
          date: [null],
          taux: [null],
        })
      )
    }
    return arr
  }
  itemOptionLineaire(): FormGroup[] {
    const arr: any[] = [];
    if (!this.edit) {
      arr.push(
        this.formBuild.group({
          uuid: [null],
          id: [null],
          itineraire: [null, [Validators.required]],
          date: [null, [Validators.required]],
          distance: [null, [Validators.required]],
        })
      )
    }
    return arr
  }
  itemOptionTcb(): FormGroup[] {
    const arr: any[] = [];
    if (!this.edit) {
      arr.push(
        this.formBuild.group({
          uuid: [null],
          id: [null],
          itineraire: [null, [Validators.required]],
          date: [null, [Validators.required]],
          taux: [null, [Validators.required]],
        })
      )
    }
    return arr
  }
  
  addOptionTep() {
    return this.optionsTep.push(
      this.formBuild.group({
        uuid: [null],
        id: [null],
        itineraire: [null, [Validators.required]],
        date: [null, [Validators.required]],
        taux: [null, [Validators.required]],
      })
    );
  }
  addOptionDecompte() {
    return this.optionsDecmpte.push(
      this.formBuild.group({
        dqe: [null, [Validators.required]],
        numero: [null, [Validators.required]],
        montantP: [null, [Validators.required]],
        dateP: [null, [Validators.required]],
      })
    );
  }
  addOptionTcb() {
    return this.optionsTcb.push(
      this.formBuild.group({
        uuid: [null],
        id: [null],     
        date: [null, [Validators.required]],
        itineraire: [null, [Validators.required]],
        taux: [null, [Validators.required]]
      })
    );
  }
  addProjet() {
    return this.optionsLineaire.push(
      this.formBuild.group({
        uuid: [null],
        id: [null],
        itineraire: [null],
        date: [null],
        distance: [null]
      })
    );
  }
  onDeleteProjet(item,i) {
    this.optionsLineaire.removeAt(i)
    this.deletedP.push(
      this.formBuild.group({
        uuid: [item.value.uuid]
      })
    );
  }
  onDeleteOptionTep(item, i) {
    console.log('item',item)
    this.optionsTep.removeAt(i)
     this.deletedTeP.push(
      this.formBuild.group({
        uuid: [item.value.uuid]
      })
    );
  }
  onDeleteOptionDecompte(item, i) {
    this.optionsDecmpte.removeAt(i)
    this.deletedDec.push(
      this.formBuild.group({
        uuid: [item.value.uuid]
      })
    );
  }

  onDeleteOptionTcb(item, i) {
    this.optionsTcb.removeAt(i)
    this.deletedTcb.push(
      this.formBuild.group({
        uuid: [item.value.uuid]
      })
    );
  }
  onSubmit(etat ?) {
    this.submit = true;
    if(etat === 'VALIDE') {
      Swal.fire({
        title: '',
        text: "Confirmez-vous l'enregistrement ? Aucune modification ne sera possible par la suite.",
        icon: 'warning',
        showCancelButton: true,
        showCloseButton: true,
        confirmButtonText: 'Confirmer <i class="fas fa-check"></i>',
        cancelButtonText: 'Annuler <i class="feather icon-x-circle"></i>',
        confirmButtonColor: '#1bc943',
        reverseButtons: true,
      }).then((result) => {
      if (!result.dismiss) {         
          this.form.patchValue({ etat: etat }); 
          const form = this.form.getRawValue();
          const file = this.uploadService.getDataFileUpload()
          const files = this.uploadService.getDataFolderUpload()
          const data = this.uploadService.onSaveFormData(form, files, file);
          console.log('data',data)
          this.planningDecompteService.add(data).subscribe(
            res => {
              if (res.status === 'success') {
                this.uploadService.setDataForFolderUpload(null);
                this.uploadService.setDataForFileUpload(null);
                this.modal.close('new');
                this.emitter.emit({ action: 'PLANNING_DECOMPTE', payload: res.data });
              }
              this.emitter.stopLoading();
            },
            error => { }
          );
        }      
      });
    }else {
      this.form.patchValue({ etat: etat }); 
      const form = this.form.getRawValue();      
      const file = this.uploadService.getDataFileUpload()
      const files = this.uploadService.getDataFolderUpload()
      const data = this.uploadService.onSaveFormData(form, files, file);      
      this.planningDecompteService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.uploadService.setDataForFolderUpload(null);
            this.uploadService.setDataForFileUpload(null);
            this.modal.close('new');
            this.emitter.emit({ action: 'PLANNING_DECOMPTE', payload: res.data });
          }
          this.emitter.stopLoading();
        },
        error => { }
      );
    }    
  }
  onClose() {
    this.form.reset()
    this.modal.close('ferme');
  }

  onConfirme(type?) {
    let etat = '';
    etat = type ? type : 'VALIDE';
    Swal.fire({
      title: '',
      text: "Confirmez-vous l'enregistrement ?",
      icon: 'warning',
      showCancelButton: true,
      showCloseButton: true,
      confirmButtonText: 'Confirmer <i class="fas fa-check"></i>',
      cancelButtonText: 'Annuler <i class="feather icon-x-circle"></i>',
      confirmButtonColor: '#1bc943',
      reverseButtons: true,
    }).then((result) => {
      if (!result.dismiss) {             
        console.log(result, etat)
        this.onSubmit(etat);
      }      
    });
  }
  get optionsTep() { return this.form.get('optionsTep') as FormArray; }
  get optionsTcb() { return this.form.get('optionsTcb') as FormArray; }
  get optionsDecmpte() { return this.form.get('optionsDecmpte') as FormArray; }
  get optionsLineaire() { return this.form.get('optionsLineaire') as FormArray; }
  get f() { return this.form.controls; }
  get deletedP() { return this.form.get("deletedP") as FormArray;}
  get deletedTeP() { return this.form.get("deletedTeP") as FormArray;}
  get deletedDec() { return this.form.get("deletedDec") as FormArray;}
  get deletedTcb() { return this.form.get("deletedTcb") as FormArray;}
}
