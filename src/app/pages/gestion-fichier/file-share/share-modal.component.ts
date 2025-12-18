import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Agent } from '@core/models/rh/agent';
import { EmitterService } from '@core/services/extra/emitter.service';
import { AgentService } from '@core/services/rh/agent.service';
import { GestionFichierService } from '@core/services/gestion-fichier/gestion-fichier.service';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-share-modal',
  templateUrl: './share-modal.component.html',
  styleUrls: ['./share-modal.component.scss']
})
export class ShareModalComponent implements OnInit {
  @Input() modalRefData: any;

  loading: boolean = false;
  submitted: boolean = false;
  title: string = 'Partager des fichiers';

  toast = GlobalComponent.Toast;
  validation = GlobalComponent.validation;

  form: FormGroup;
  agents: Agent[] = [];
  filteredAgents: Agent[] = [];
  selectedAgents: Agent[] = [];
  selectedItems: any[] = [];

  constructor(
    public modal: NgbActiveModal,
    private formBuilder: FormBuilder,
    private emitter: EmitterService,
    private agentService: AgentService,
    private gestionFichierService: GestionFichierService
  ) {}

  ngOnInit(): void {
    this.selectedItems = this.modalRefData?.items || [];
    this.initForm();
    this.loadAgents();
    
    if (this.selectedItems.length === 1) {
      this.title = `Partager: ${this.selectedItems[0].name}`;
    } else if (this.selectedItems.length > 1) {
      this.title = `Partager ${this.selectedItems.length} éléments`;
    }
  }

  initForm(): void {
    this.form = this.formBuilder.group({
      agents: [[], [Validators.required, Validators.minLength(1)]],
      allowDownload: [false] // Simple checkbox for download permission
    });

    // Debug: Log form controls to verify they exist
    console.log('Form controls:', Object.keys(this.form.controls));
  }

  loadAgents(): void {
    this.agentService.index().subscribe({
      next: (response: Agent[]) => {
        this.agents = response || [];
        this.filteredAgents = [...this.agents];
      },
      error: (error) => {
        console.error('Error loading agents:', error);
        this.showErrorMessage('Erreur lors du chargement des agents');
      }
    });
  }

  filterAgents(searchTerm: string): void {
    if (!searchTerm.trim()) {
      this.filteredAgents = [...this.agents];
      return;
    }

    const term = searchTerm.toLowerCase();
    this.filteredAgents = this.agents.filter(agent => 
      `${agent.nom}`.toLowerCase().includes(term) ||
      agent.email?.toLowerCase().includes(term) ||
      agent.contact?.includes(term) ||
      agent.profession?.toLowerCase().includes(term)
    );
  }

  trackByAgentId(index: number, agent: Agent): string {
    return agent.uuid || index.toString();
  }

  onAgentSelect(agent: Agent): void {
    const index = this.selectedAgents.findIndex(a => a.uuid === agent.uuid);
    
    if (index === -1) {
      this.selectedAgents.push(agent);
    } else {
      this.selectedAgents.splice(index, 1);
    }
    
    this.form.patchValue({ agents: this.selectedAgents });
  }

  isAgentSelected(agent: Agent): boolean {
    return this.selectedAgents.some(a => a.uuid === agent.uuid);
  }

  removeAgent(agent: Agent): void {
    const index = this.selectedAgents.findIndex(a => a.uuid === agent.uuid);
    if (index !== -1) {
      this.selectedAgents.splice(index, 1);
      this.form.patchValue({ agents: this.selectedAgents });
    }
  }

  onSubmit(): void {
    this.submitted = true;
    
    if (this.form.invalid || this.selectedAgents.length === 0) {
      this.showErrorMessage('Veuillez sélectionner au moins un agent');
      return;
    }

    this.loading = true;

    const sharePromises = this.selectedItems.map(item => {
      const shareData = {
        uuid: item.key,
        users: this.selectedAgents.map(agent => agent.uuid),
        allowDownload: this.form.value.allowDownload
      };

      console.log('Sharing item:', item, 'with data:', shareData);
      
      const formData = new FormData();
      formData.append('data', JSON.stringify(shareData));

      return this.gestionFichierService.shareFolderFile(formData).toPromise();
    });

    Promise.all(sharePromises)
      .then((responses) => {
        console.log('Items shared successfully:', responses);
        
        const agentNames = this.selectedAgents.map(a => a.nom).join(', ');
        const permissionText = this.form.value.allowDownload ? 
          'avec autorisation de téléchargement' : 
          'sans autorisation de téléchargement';
        
        this.showSuccessMessage(
          `Fichiers partagés avec succès avec: ${agentNames} ${permissionText}`
        );
        
        this.emitter.emit({
          action: 'FILES_SHARED',
          payload: {
            items: this.selectedItems,
            agents: this.selectedAgents,
            allowDownload: this.form.value.allowDownload,
            responses: responses
          }
        });
        
        this.modal.close('shared');
      })
      .catch((error) => {
        console.error('Error sharing items:', error);
        this.showErrorMessage('Erreur lors du partage des fichiers');
      })
      .finally(() => {
        this.loading = false;
      });
  }

  onClose(): void {
    this.modal.close('closed');
  }

  private showSuccessMessage(message: string): void {
    Swal.fire({
      title: 'Succès',
      text: message,
      icon: 'success',
      confirmButtonColor: '#198754'
    });
  }

  private showErrorMessage(message: string): void {
    Swal.fire({
      title: 'Erreur',
      text: message,
      icon: 'error',
      confirmButtonColor: '#dc3545'
    });
  }

  get f() {
    return this.form.controls;
  }
}