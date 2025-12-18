import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Reception } from '@core/models/tiers/reception';
import { ReceptionService } from '@core/services/tiers/reception.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-reception-show',
  templateUrl: './reception-show.component.html',
  styleUrls: ['./reception-show.component.scss']
})
export class ReceptionShowComponent implements OnInit {

  title: string = '';
  reception: Reception;
  inFiles: any
  files: any

  constructor(
    public modal: NgbActiveModal,
    private receptionService: ReceptionService,
  ) {
    this.reception = this.receptionService.getReception()
    this.title = 'Détail sur le bon de reception'
  }

  ngOnInit() {
  }

  onClose() {
    this.modal.close();
  }
}
