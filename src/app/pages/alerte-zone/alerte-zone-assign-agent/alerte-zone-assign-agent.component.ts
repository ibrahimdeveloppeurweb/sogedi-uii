import { Component, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { AgentService } from '@core/services/rh/agent.service';
import { Agent } from '@core/models/rh/agent';
import { AlerteZone } from '@core/models/alerte-zone/alerte-zone';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlerteZoneService } from '@core/services/alerte-zone/alerte-zone.service';
import { EmitterService } from '@core/services/extra/emitter.service';

@Component({
  selector: 'app-alerte-zone-assign-agent',
  templateUrl: './alerte-zone-assign-agent.component.html',
  styleUrls: ['./alerte-zone-assign-agent.component.scss']
})
export class AlerteZoneAssignAgentComponent implements OnInit {
  
  alerte: AlerteZone;
  selectedAgent: Agent | null = null;
  assignForm: FormGroup;
  loading = false;
  submit = false;

  constructor(
    public activeModal: NgbActiveModal,
    private fb: FormBuilder,
    private alerteZoneService: AlerteZoneService,
    private agentService: AgentService,
    private emitter: EmitterService
  ) { }

  ngOnInit(): void {
    this.initForm();
  }

  initForm() {
    this.assignForm = this.fb.group({
      alerte_uuid: [this.alerte.uuid, Validators.required],
      agent_uuid: [null, Validators.required],
      priorite: ['Normal'],
      date_limite: [this.getDefaultDueDate()],
      note_assignation: [null]
    });
  }

  getDefaultDueDate(): string {
    const date = new Date();
    date.setDate(date.getDate() + 3); // Default to 3 days from now
    return date.toISOString().split('T')[0];
  }

  onAgentSelected(uuid: string) {
    if (uuid) {
      this.agentService.show(uuid).subscribe(
        (agent: Agent) => {
          //this.selectedAgent = agent;
          this.f['agent_uuid'].setValue(uuid);
        },
        error => {
          console.error('Error loading agent details:', error);
        }
      );
    } else {
      this.selectedAgent = null;
      this.f['agent_uuid'].setValue(null);
    }
  }

  onSubmit() {
    this.submit = true;
    
    if (this.assignForm.valid) {
      this.loading = true;
      
      this.alerteZoneService.assignToAgent(this.assignForm.value).subscribe(
        (response: any) => {
          this.loading = false;
          this.emitter.emit({
            action: 'ALERTE_ASSIGNED',
            payload: response.data
          });
          this.activeModal.close('success');
        },
        error => {
          this.loading = false;
          console.error('Error assigning alert:', error);
        }
      );
    }
  }

  close() {
    this.activeModal.dismiss('cancel');
  }

  get f() {
    return this.assignForm.controls;
  }
}