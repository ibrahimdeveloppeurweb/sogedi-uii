import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { Message } from '@core/models/plainte/message';
import { Plainte } from '@core/models/plainte/plainte';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { ParService } from '@core/services/indemnisation/par.service';
import { PlainteService } from '@core/services/plainte/plainte.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import Swal from 'sweetalert2/dist/sweetalert2.js';

@Component({
  selector: 'app-message-add',
  templateUrl: './message-add.component.html',
  styleUrls: ['./message-add.component.scss']
})
export class MessageAddComponent implements OnInit {

  public form!: FormGroup;
  parList: any[] = []
  title: any = '';
  type: any = '';
  user: any = '';
  projet: any = '';
  plainte: Plainte;
  message: Message;
  placeHolder: any = '';
  visibilite: any = null;

  TypeRow = [
    {label: 'Privé', value: 'PRIVER'},
    {label: 'Public', value: 'PUBLIC'}
  ]

  file: any[] = [];
  files: any[] = [];
  inFile: any[] = [];
  inFiles: any[] = [];

  constructor(
    private plainteService: PlainteService,
    private parService: ParService,
    private router: Router,
    private modalService: NgbModal,
    public fb: FormBuilder,
    private uploadService: FolderUploadService,
    private emitter: EmitterService
  ) {
    this.user = JSON.parse(localStorage.getItem('sgd_token'));
    this.plainte = this.plainteService.getPlainte();
    this.type = this.plainteService.type;
    switch (this.type) {
      case 'REPONSE':
        this.title = 'Envoyer une réponse';
        this.placeHolder = 'Saisir le message...';
        this.visibilite = 'PUBLIC';
        break;
      case 'CLOTURER':
        this.title = 'Cloturer une plainte';
        this.placeHolder = 'Votre plainte a été clôturée. Nous vous remercions pour votre attention et restons à votre écoute.';
        this.visibilite = 'PRIVER';
        break;

      default:
        break;
    }
    this.newForm();
  }

  ngOnInit(): void {
  }

  newForm(){
    this.form = this.fb.group({
      id: [null],
      uuid: [null],
      code: [null],
      plainte: [this.plainte.uuid],
      message: [this.placeHolder],
      user: [this.user.nom],
      userRole: [this.user.role],
      base64data: [null],
      type: [this.type],
      status: [this.visibilite]
    });
  }

  onFormSubmit(){
    const form = this.form.getRawValue();
    const file = this.uploadService.getDataFileUpload()
    const files = this.uploadService.getDataFolderUpload()
    const data = this.uploadService.onSaveFormData(form, files, file);

    switch (this.type) {
      case 'REPONSE':
        // this.plainteService.message(data).subscribe((res: any) => {
        //   Swal.fire({
        //     icon: 'success',
        //     title: 'Succès',
        //     text: 'Votre réponse a bien été envoyée!'
        //   });
        //   this.emitter.emit({ action: 'PLAINTE_UPDATED', payload: res.data });
        //   this.modalService.dismissAll();
        // })
        break;
      case 'CLOTURER':
        this.plainteService.validate(data).subscribe((res: any) => {
          Swal.fire({
            icon: 'success',
            title: 'Succès',
            text: 'La plainte a bien été cloturée!'
          });
          this.emitter.emit({ action: 'PLAINTE_UPDATED', payload: res.data });
          this.modalService.dismissAll();
        })
        break;
      default:
        break;
    }

  }

  onClose(){
    this.form.reset()
    this.modalService.dismissAll();
  }

  get f() {return this.form.controls;}

}
