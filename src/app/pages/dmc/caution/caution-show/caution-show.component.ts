import { Component, OnInit } from '@angular/core';
import { Caution } from '@core/models/dmc/caution';
import { CautionService } from '@core/services/dmc/caution.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-caution-show',
  templateUrl: './caution-show.component.html',
  styleUrls: ['./caution-show.component.scss']
})
export class CautionShowComponent implements OnInit {

  title: string = '';
  caution: Caution

  constructor(

    public modal: NgbActiveModal,
    private cautionService: CautionService,
  ) {
    this.caution = this.cautionService.getCaution()
    console.log('folder', this.caution)
    this.title = 'Détail sur la caution ' + this.caution.numero
  }

  ngOnInit() {
  }

  onClose() {
    this.modal.close();
  }
}
