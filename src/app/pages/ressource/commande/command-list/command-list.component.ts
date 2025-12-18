import { Component, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Command } from '@core/models/ressource/command';
import { Ressource } from '@core/models/ressource/ressoure';
import { CommandShowComponent } from '../command-show/command-show.component';
import { CommandService } from '@core/services/ressource/command.service';

@Component({
  selector: 'app-command-list',
  templateUrl: './command-list.component.html',
  styleUrl: './command-list.component.scss'
})
export class CommandListComponent implements OnInit {

  commands: Command[];
  rotate: false;
  ressources: Ressource[]

  constructor(
    private modalService: NgbModal,
    private commandService: CommandService,
  ) {
    this.commands = this.commandService.getCommandList()
   }

  ngOnInit() {
  }

  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
      if(result == 'new') {
        this.commandService.index().subscribe(res => { return this.commands = res; }, error => {});
      }
    }, (reason) => {});
  }

  showCommand(row) {
    this.commandService.setCommand(row);
    this.modal(CommandShowComponent, 'modal-basic-title', 'xl', true, 'static')
  }

}
