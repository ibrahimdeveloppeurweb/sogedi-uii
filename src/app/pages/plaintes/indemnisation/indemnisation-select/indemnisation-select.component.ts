import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { Plainte } from '@core/models/plainte/plainte';
import { EmitterService } from '@core/services/extra/emitter.service';
import { ParService } from '@core/services/indemnisation/par.service';
import { PlainteService } from '@core/services/plainte/plainte.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import Swal from 'sweetalert2/dist/sweetalert2.js';

@Component({
  selector: 'app-indemnisation-select',
  templateUrl: './indemnisation-select.component.html',
  styleUrls: ['./indemnisation-select.component.scss']
})
export class IndemnisationSelectComponent implements OnInit {

  public form!: FormGroup;
  parList: any[] = []
  projet: any = '';
  plainte: Plainte;

  constructor(
    private plainteService: PlainteService,
    private parService: ParService,
    private router: Router,
    private modalService: NgbModal,
    public fb: FormBuilder,
    private emitter: EmitterService
  ) {
      // this.plainte = this.plainteService.getPlainte();
      // this.projet = this.plainte.projet;
      // this.parService.getList(this.projet.uuid).subscribe((res: any) => {
      //   this.parList = res.data
      //   return this.parList
      // })
      // this.newForm();
  }

  ngOnInit(): void {

  }

  newForm(){
    this.form = this.fb.group({
      id: [null],
      uuid: [null],
      indemnisation: [null],
      plainte: [null]
    });
  }

  onFormSubmit(){
    // this.f.plainte.setValue(this.plainte.uuid)
    // const data = this.form.getRawValue();
    // this.plainteService.addIndemnisation(data).subscribe((res: any) => {
    //   Swal.fire({
    //     icon: 'success',
    //     title: 'Succès',
    //     text: 'La plainte a bien été rajoutée au PAR!'
    //   });
    //   this.emitter.emit({ action: 'PLAINTE_UPDATED', payload: res.data });
    //   this.modalService.dismissAll();
    // })
  }

  onClose(){
    this.form.reset()
    this.modalService.dismissAll();
  }

  get f() {return this.form.controls;}

}
