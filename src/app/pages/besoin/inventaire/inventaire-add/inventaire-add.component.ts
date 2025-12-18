import Swal from 'sweetalert2';
import { Globals } from '@core/helpers/globals';
import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Entrepot } from '@core/models/moyens-generaux/entrepot';
import { EmitterService } from '@core/services/extra/emitter.service';
import { StockService } from '@core/services/ressource/stock.service';
import { RessourceService } from '@core/services/ressource/ressource.service';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { InventaireService } from '@core/services/moyens-generaux/inventaire.service';

@Component({
  selector: 'app-inventaire-add',
  templateUrl: './inventaire-add.component.html',
  styleUrls: ['./inventaire-add.component.scss']
})
export class InventaireAddComponent implements OnInit {
  @Input() modalRefData: any;
  @Input() edit: boolean = false;
  @Input() entrepots: any[];

  title: string = 'Ajouter un nouvel inventaire';
  form: FormGroup;
  ressourceForm: FormGroup;
  ressources: any[] = [];
  ressourceList: any[] = [];
  ressourceSelected: any;
  uniteSelected: string = '';
  quantiteSelected: string = '';
  entrepot: Entrepot;

  indexP: number = 0;
  submitted: boolean = false;
  submit: boolean = false;
  loading: boolean = false;

  validation = Globals.required;
  curentUser = Globals.user;

  constructor(
    private fb: FormBuilder,
    public modal: NgbActiveModal,
    private emitter: EmitterService,
    private stockService:StockService,
    private ressourceService: RessourceService,
    private uploadService: FolderUploadService,
    private inventaireService: InventaireService,
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      dateDebut: [null, Validators.required],
      dateFin: [null, Validators.required],
      stocks: this.fb.array([]),
    });

    this.ressourceForm = this.fb.group({
      ressource: [null, Validators.required],
      unite: [null, Validators.required],
      quantite: [null],
      quantiteReelle: [null, Validators.required]
    });
    this.getRessources();
  }

  getRessources() {
    this.ressourceService.index(null, null, null, null, null, 'budget').subscribe(res => {
      if (res) {
        this.ressources = res;
        this.ressourceList = [...res];
      }
    });
  }
  selectRessource($event) {
    let ressourceUuid;
    if (typeof $event === 'string') {
      ressourceUuid = $event;
    } else if ($event && $event.uuid) {
      ressourceUuid = $event.uuid;
    } else {
      this.ressourceForm.reset();
      this.ressourceSelected = null;
      return;
    }

    this.ressourceSelected = this.ressources.find(res => res.uuid === ressourceUuid);
    if (this.ressourceSelected) {
      this.r['ressource'].setValue(this.ressourceSelected.uuid);
      this.r['unite'].setValue(this.ressourceSelected.unite);
      this.getEntrepotStocks(ressourceUuid);
    }
  }

  getEntrepotStocks(ressourceUuid: string) {
  this.stockService.index().subscribe({
    next: (response: any) => {
      const stocks = response.data || response;
      const stockTrouve = stocks.find(stock => {
        console.log('Comparaison:', stock.ressource?.uuid, 'vs', ressourceUuid);
        return stock.ressource?.uuid === ressourceUuid;
      });
      
      const quantiteTheorique = stockTrouve ? stockTrouve.quantite : 0;
      this.r['quantite'].setValue(quantiteTheorique);
    },
    error: () => {
      this.r['quantite'].setValue(0);
    }
  });
}
  
  onLoadRessource(uuid) {
    this.ressourceService.index(uuid).subscribe((res: any) => {
      if (res) {
        this.ressourceSelected = res.data;

      }
    });
  }

  addBesoin() {
  const selectedUuid = this.ressourceForm.value.ressource;
  const alreadyExists = this.stocks.value.some(item => item.ressource === selectedUuid);

  if (!alreadyExists && this.ressourceSelected) {
    this.stocks.push(
      this.fb.group({
        uuid: [null],
        id: [null],
        index: [this.indexP++],
        ressource: [this.ressourceSelected.uuid, Validators.required],
        libelle: [this.ressourceSelected.libelle, Validators.required],
        unite: [this.ressourceSelected.unite],
        quantite: [this.ressourceForm.value.quantite, Validators.required], 
        quantiteReelle: [this.ressourceForm.value.quantiteReelle, Validators.required] 
      })
    );

    this.ressourceList = this.ressourceList.filter(r => r.uuid !== this.ressourceSelected.uuid);
    this.ressourceForm.reset();
    this.ressourceSelected = null;
    } else {
      Swal.fire('Attention !', 'Cette ressource a déjà été ajoutée à la liste de stocks !', 'warning');
    }
  }

  onDeleteRessource(item: any) {
    const index = this.stocks.controls.findIndex(ctrl => ctrl.value.index === item.index);
    if (index !== -1) {
      this.stocks.removeAt(index);
    }
  }

  onConfirm() {
    this.submitted = true;

    if (this.form.invalid || this.stocks.length === 0) {
      Swal.fire('Erreur', 'Veuillez remplir correctement tous les champs.', 'error');
      return;
    }

    const payload = this.form.value;
    this.modal.close(payload);
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      const data = this.uploadService.onSaveFormData(form, null, null);
      this.inventaireService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'INVENTAIRE_UPDATED', payload: res.data });
            } else {
              this.form.reset()
              this.emitter.emit({ action: 'INVENTAIRE_ADD', payload: res.data });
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
  
  onClose() {
    this.modal.dismiss('close');
  }
  get f() {
    return this.form.controls;
  }

  get r() {
    return this.ressourceForm.controls;
  }

  get stocks(): FormArray {
    return this.form.get('stocks') as FormArray;
  }

}
