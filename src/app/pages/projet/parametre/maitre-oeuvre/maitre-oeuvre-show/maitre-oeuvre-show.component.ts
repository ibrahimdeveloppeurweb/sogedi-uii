import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MaitreOeuvre } from '@core/models/sap-mod/maitre-oeuvre';
import { EmitterService } from '@core/services/extra/emitter.service';
import { MaitreOeuvreService } from '@core/services/sap-mod/maitre-oeuvre.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-maitre-oeuvre-show',
  templateUrl: './maitre-oeuvre-show.component.html',
  styleUrl: './maitre-oeuvre-show.component.scss'
})
export class MaitreOeuvreShowComponent implements OnInit {
  edit: boolean = false;
  maitre!: MaitreOeuvre;
  loading: boolean = false;
  toast = GlobalComponent.Toast;
  modalRefData = { maitre: null };
  theming = GlobalComponent.theming;

  constructor(
    private emitter: EmitterService,
    private formBuilder: FormBuilder,
    private activeModal: NgbActiveModal,
    private maitreService: MaitreOeuvreService,
  ) {
  }

  ngOnInit(): void {
    this.maitre = this.modalRefData?.maitre;
  }

  close() {
    this.activeModal.close('Close');
  }
}