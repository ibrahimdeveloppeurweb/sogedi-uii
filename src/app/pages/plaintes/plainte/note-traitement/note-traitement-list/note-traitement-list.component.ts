import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Component, Input, OnInit } from '@angular/core';
// import { AngularEditorConfig } from '@kolkov/angular-editor';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FileComponent } from '@pages/plaintes/plainte/file/file.component';
import { NoteTraitementPlainteService } from '@core/services/plainte/note-traitement-plainte.service';

@Component({
  selector: 'app-note-traitement-list',
  templateUrl: './note-traitement-list.component.html',
  styleUrls: ['./note-traitement-list.component.scss']
})
export class NoteTraitementListComponent implements OnInit {
  @Input() notes: any[] = [];
  // config: AngularEditorConfig = {
  //   editable: true,
  //   spellcheck: true,
  //   height: '15rem',
  //   minHeight: '5rem',
  //   placeholder: 'Entrer le text ici...',
  //   translate: 'no',
  //   defaultFontName: 'Arial',
  //   customClasses: [
  //     {
  //       name: "quote",
  //       class: "quote",
  //     },
  //     {
  //       name: 'redText',
  //       class: 'redText'
  //     },
  //     {
  //       name: "titleText",
  //       class: "titleText",
  //       tag: "h1",
  //     },
  //   ]
  // };

  constructor(
    private modalService: NgbModal,
    private emitter: EmitterService,
    private noteService: NoteTraitementPlainteService
  ) {
  }

  ngOnInit() {
    this.emitter.event.subscribe((data) => {
      if (data.action === 'NOTE_TRAITEMENT_ADD') {
        this.appendToList(data.payload);
      }
      if (data.action === 'NOTE_TRAITEMENT_UPDATED') {
        this.update(data.payload);
      }
    });
  }

  onReload($event) {
  }
  appendToList(row): void {
    this.notes.unshift(row);
  }
  update(row): void {
    const index = this.notes.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.notes[index] = row;
    }
  }
  showFile(note) {
    // this.modalService.dismissAll();
    // this.noteService.setNote(note);
    // this.modal(FileComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  modal(component, type, size, center, backdrop, style?) {
    this.modalService
      .open(component, {
        ariaLabelledBy: type,
        size: size,
        centered: center,
        backdrop: backdrop
      })
      .result.then(result => {
      }, reason => { }
      );
  }
}
