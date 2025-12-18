import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { Entrepot } from '@core/models/moyens-generaux/entrepot';
import { Stock } from '@core/models/ressource/stock';
import { EmitterService } from '@core/services/extra/emitter.service';
import { EntrepotService } from '@core/services/moyens-generaux/entrepot.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { PrixAchatService } from '@core/services/ressource/prix-achat.service';
import { RessourceService } from '@core/services/ressource/ressource.service';
import { StockService } from '@core/services/ressource/stock.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DescriptionComponent } from '@pages/ressource/description/description.component';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-stock-add',
  templateUrl: './stock-add.component.html',
  styleUrl: './stock-add.component.scss'
})
export class StockAddComponent implements OnInit {
  
  form: FormGroup;
  title: string = '';
  stock: Stock;
  edit: boolean = false;
  submit: boolean = false;
  loading:boolean=false;
  validation = GlobalComponent.validation;
  file: any[] = [];
  inFile: any[] = [];
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;
  fileContent: any;
  selectedEntrepot: any
  prixPondere: number = 0
  entrepots: Array<Entrepot> = [];
  
  typeRow = [
    {label: 'Production', value: 'PRODUCTION'},
    {label: 'Distribution', value: 'DISTRIBUTION'},
    {label: 'Terminal', value: 'TERMINAL'}
  ];
  uniteRow = [
    {label: 'Kg', value: 'Kg'},
    {label: 'L', value: 'l'},
  ]

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private uploadService: FolderUploadService,
    private stockService: StockService,
    private entrepotService: EntrepotService,
    private ressourceService: RessourceService,
    private prixService: PrixAchatService,
    private modalService: NgbModal,
  ) { 
    this.edit = this.stockService.edit
    this.stock = this.stockService.getStock()
    const code = this.stock ? this.stock.code : 'Code non défini'
    this.title = (!this.edit) ? 'Ajouter un nouveau mouvement en stock' : 'Modifier du mouvement de stock ' + code;
    this.prixService.index(this.ressourceService.uuid, null).subscribe((res: any) => 
    { 
      let quantite = 0
      let montant = 0
      res.data.forEach(item => {
        montant += Number(item.montantht)
        quantite += Number(item.qteMin)
      })
     this.prixPondere = montant / quantite
    })
    this.newForm();
    this.ressourceService.show(this.ressourceService.uuid).subscribe((res: any) => {
      this.f['unite'].setValue(res.data.unite)
    })
  }

  ngOnInit() {
    this.editForm();
    this.loadEntrepot();
  }
  onClose() {
    this.form.reset()
    this.modal.close('ferme');
  }
  get f() {return this.form.controls;}

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      entrepot: [null],
      qtePiece: [null, [Validators.required]],
      valeur: [null, [Validators.required]],
      type: ['PRODUCTION'],
      ville: [null,[Validators.required]],
      commune: [null,[Validators.required]],
      quartier: [null],
      unite: [null,[Validators.required]],
      date: [null],
      ressource: [this.ressourceService.uuid]
    })
  }
  onCalcul(){
    this.f['valeur'].setValue((this.f['qtePiece'].value * this.prixPondere).toFixed(2))
  }

  AfficheStock(type){
    this.ressourceService.description = type
    this.modale(DescriptionComponent, 'modal-basic-title', 'md', true, 'static', 'full-screen')
  }

    editForm(){
    if (this.edit) {
      const data = {...this.stockService.getStock()};
      this.stockService.show(data.uuid).subscribe((res: any) => {
        this.form.patchValue(res.data);
        this.f['date'].setValue(DateHelperService.getFormatFrenchDateTime(res.data.date));
        this.f['qtePiece'].setValue(res.data.quantite);
        this.f['valeur'].setValue(res.data.valeur);
        
      this.f['entrepot'].setValue(res.data.entrepot ? res.data.entrepot.uuid : null);
      });
    }
   }
  
  loadEntrepot() {
    this.entrepotService.index().subscribe({
      next: (res: any) => {
        this.entrepots = res;
      },
      error: (error) => {
        console.log('error loading parcs', error);
      }
    });
  }
  onSubmit() {
  this.submit = true;
  
  if (this.form.valid && !this.loading) { 
    this.loading = true; 
    
    const data = this.form.value;
    const form = this.uploadService.onSaveFileUpload(data, null);
    
    this.stockService.add(form).subscribe({
      next: (res) => {
        if (res.status === 'success') {
          this.modal.close('new');
          if (this.form.value.uuid) {
            this.emitter.emit({ action: 'STOCK_UPDATED', payload: res.data });
          } else {
            this.emitter.emit({ action: 'STOCK_ADD', payload: res.data });
          }
        }
        this.loading = false; 
      },
      error: (error) => {
        this.loading = false; 
        console.error('Erreur:', error);
      }
    });
  }
}

  modale(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
    }, (reason) => {});
  }


}

