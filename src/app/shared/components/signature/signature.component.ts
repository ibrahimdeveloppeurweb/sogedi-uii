import { DOCUMENT } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Agent } from '@core/models/rh/agent';
import { EmitterService } from '@core/services/extra/emitter.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { AgentService } from '@core/services/rh/agent.service';
import { environment } from '@env/environment';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-signature',
  templateUrl: './signature.component.html',
  styleUrl: './signature.component.scss'
})
export class SignatureComponent implements OnInit {

  submit: boolean = false;
  agent: Agent;
  title: string = '';
  form: FormGroup;
  edit: boolean = false;
  file: any[] = [];
  inFile: any[] = [];
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;
  fileContent: any;
  publicUrl = environment.publicUrl;
  user: any;

  constructor(
    private auth: TokenStorageService,
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private agentService: AgentService,
    private uploadService: FolderUploadService,
    @Inject(DOCUMENT) private document: Document
  ) {
    this.user = JSON.parse(localStorage.getItem('token-agr-data'));
    this.agent = this.agentService.getAgent();
    this.title = "Ajouter une signature"
    this.newForm();
  }

  ngOnInit(): void {
  }
  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      agent:[this.agent ? this.agent.uuid : this.user.agent ? this.user.agent : null, [Validators.required]]
    });
  }

  onSubmit() {
    this.submit = true;

    if (this.form.valid) {
      const form = this.form.value;
      console.log('Form submitted:', form);
      const files = this.uploadService.getDataFolderUpload()
      const file = this.uploadService.getDataFileUpload()
      const data = this.uploadService.onSaveFormData(form, files, file);
      this.agentService.signature(data).subscribe(res => {
          if (res.status === 'success') {
            this.modal.close('SIGNATURE_ADD');
            this.auth.isOpen = false
            if (res && res.data && res.data.signature && res.data.signature.file) {
              this.auth.setSignatureToken(res.data.signature.file.fullPath);
            }
            this.emitter.emit({action: 'AGENT_SIGNATURE', payload: res.data});
          }
          this.emitter.stopLoading();
          this.document.location.reload();
        },
        error => { });
    } else {
      return;
    }
  }
  onClose() {
    this.form.reset()
    this.modal.close('ferme');
  }

  get f() { return this.form.controls; }
}
