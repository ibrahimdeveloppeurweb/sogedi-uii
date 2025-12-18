import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Ministere } from '@core/models/sap-mod/ministere';
import { EmitterService } from '@core/services/extra/emitter.service';
import { MinistereService } from '@core/services/sap-mod/ministere.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-ministere-show',
  templateUrl: './ministere-show.component.html',
  styleUrl: './ministere-show.component.scss'
})
export class MinistereShowComponent implements OnInit {
  edit: boolean = false;
  ministere!: Ministere;
  loading: boolean = false;
  toast = GlobalComponent.Toast;
  modalRefData = { ministere: null };
  theming = GlobalComponent.theming;

  constructor(
    private emitter: EmitterService,
    private formBuilder: FormBuilder,
    private activeModal: NgbActiveModal,
    private ministereService: MinistereService,
  ) {
  }

  ngOnInit(): void {
    this.ministere = this.modalRefData?.ministere;
  }

  close() {
    this.activeModal.close('Close');
  }
}