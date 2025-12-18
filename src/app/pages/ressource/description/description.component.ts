import { Component, OnInit } from '@angular/core';
import { RessourceService } from '@core/services/ressource/ressource.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-description',
  templateUrl: './description.component.html',
  styleUrl: './description.component.scss'
})
export class DescriptionComponent implements OnInit {

  type: string = ''
  methode: string = ''
  constructor(
    public modal: NgbActiveModal,
    private ressourceService: RessourceService
  ) { 
    this.type = this.ressourceService.description
    this.methode = this.ressourceService.methode
  }

  ngOnInit() {
  }

  onClose() {
    this.modal.close('ferme');
  }

}
