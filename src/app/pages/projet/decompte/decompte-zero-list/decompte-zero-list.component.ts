import { Component, Input, OnInit } from "@angular/core";
import { DecompteZero } from "@core/models/projet/decompte-zero";
import { DecompteService } from "@core/services/projet/decompte.service";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { DecompteZeroAddComponent } from "../decompte-zero-add/decompte-zero-add.component";

@Component({
  selector: "app-decompte-zero-list",
  templateUrl: "./decompte-zero-list.component.html",
  styleUrls: ['./decompte-zero-list.component.scss']
})
export class DecompteZeroListComponent implements OnInit {
  @Input() decomptes: DecompteZero[];
  isLoading: boolean = false;

  constructor(
    private modalService: NgbModal,
    private decompteService: DecompteService
  ) {}

  ngOnInit(): void {
    this.getdecompteZero();
  }

  editDecompteZ(row) {
    this.modalService.dismissAll();
    this.decompteService.setDecompteZero(row);
    this.modal(
      DecompteZeroAddComponent,
      "modal-basic-title",
      "xl",
      true,
      "static"
    );
  }
  modal(component, type, size, center, backdrop) {
    this.modalService
      .open(component, {
        ariaLabelledBy: type,
        size: size,
        centered: center,
        backdrop: backdrop
      })
      .result.then(
        (result: any) => {},
        reason => {}
      );
  }

  getdecompteZero() {
    this.decomptes= [];
    this.isLoading = true;
    this.decompteService.index().subscribe((res)=>
      { 
        if(res) {
          this.decomptes= res;
          console.log(res)
          this.isLoading= false;
        }
      }
    )
  }
}
