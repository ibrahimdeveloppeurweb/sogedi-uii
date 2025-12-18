import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProjetRoutingModule } from './projet-routing.module';
import { SharedModule } from '@shared/shared.module';
import { ProjetAddComponent } from './projet/projet-add/projet-add.component';
import { ProjetListComponent } from './projet/projet-list/projet-list.component';
import { ProjetShowComponent } from './projet/projet-show/projet-show.component';
import { PndAddComponent } from './pnd/pnd-add/pnd-add.component';
import { PndListComponent } from './pnd/pnd-list/pnd-list.component';
import { PndShowComponent } from './pnd/pnd-show/pnd-show.component';
import { ProgrammeAddComponent } from './programme/programme-add/programme-add.component';
import { ProgrammeListComponent } from './programme/programme-list/programme-list.component';
import { ProgrammeShowComponent } from './programme/programme-show/programme-show.component';
import { GroupeProjetAddComponent } from './groupe-projet/groupe-projet-add/groupe-projet-add.component';
import { GroupeProjetListComponent } from './groupe-projet/groupe-projet-list/groupe-projet-list.component';
import { GroupeProjetShowComponent } from './groupe-projet/groupe-projet-show/groupe-projet-show.component';
import { DocumentAddComponent } from './document/document-add/document-add.component';
import { DocumentListComponent } from './document/document-list/document-list.component';
import { MembreProjetAddComponent } from './membre-projet/membre-projet-add/membre-projet-add.component';
import { MembreProjetListComponent } from './membre-projet/membre-projet-list/membre-projet-list.component';
import { MembreProjetShowComponent } from './membre-projet/membre-projet-show/membre-projet-show.component';
import { SuiviProjetComponent } from './suivi-projet/suivi-projet.component';
import { ConstatListComponent } from './suivi-projet/constat/constat-list/constat-list.component';
import { ConstatAddComponent } from './suivi-projet/constat/constat-add/constat-add.component';
import { ConstatShowComponent } from './suivi-projet/constat/constat-show/constat-show.component';
import { ReunionAddComponent } from './suivi-projet/reunion/reunion-add/reunion-add.component';
import { ReunionListComponent } from './suivi-projet/reunion/reunion-list/reunion-list.component';
import { ReunionShowComponent } from './suivi-projet/reunion/reunion-show/reunion-show.component';
import { ParametreProjetComponent } from './parametre/parametre-projet/parametre-projet.component';
import { MinistereAddComponent } from './parametre/ministere/ministere-add/ministere-add.component';
import { MinistereListComponent } from './parametre/ministere/ministere-list/ministere-list.component';
import { MinistereShowComponent } from './parametre/ministere/ministere-show/ministere-show.component';
import { MaitreOeuvreAddComponent } from './parametre/maitre-oeuvre/maitre-oeuvre-add/maitre-oeuvre-add.component';
import { MaitreOeuvreListComponent } from './parametre/maitre-oeuvre/maitre-oeuvre-list/maitre-oeuvre-list.component';
import { MaitreOeuvreShowComponent } from './parametre/maitre-oeuvre/maitre-oeuvre-show/maitre-oeuvre-show.component';
import { ImpactAddComponent } from './impact-social/impact-add/impact-add.component';
import { ImpactListComponent } from './impact-social/impact-list/impact-list.component';
import { ImpactShowComponent } from './impact-social/impact-show/impact-show.component';
import { PvVisiteAddComponent } from './suivi-projet/visite/pv/pv-visite-add/pv-visite-add.component';
import { PvVisiteListComponent } from './suivi-projet/visite/pv/pv-visite-list/pv-visite-list.component';
import { PvVisiteShowComponent } from './suivi-projet/visite/pv/pv-visite-show/pv-visite-show.component';
import { VisiteListComponent } from './suivi-projet/visite/visite-list/visite-list.component';
import { VisiteShowComponent } from './suivi-projet/visite/visite-show/visite-show.component';
import { VisiteAddComponent } from './suivi-projet/visite/visite-add/visite-add.component';
import { ChantierComponent } from './chantier/chantier.component';
import { ContratComponent } from '@pages/gestion/contrat/contrat.component';
import { PvReunionAddComponent } from './suivi-projet/reunion/pv/pv-reunion-add/pv-reunion-add.component';
import { DqeComponent } from './chantier/dqe/dqe.component';
import { PlanningProjetComponent } from './chantier/planning-projet/planning-projet.component';
import { PvReunionListComponent } from './suivi-projet/reunion/pv/pv-reunion-list/pv-reunion-list.component';
import { PvReunionShowComponent } from './suivi-projet/reunion/pv/pv-reunion-show/pv-reunion-show.component';
import { PlanningDecompteShowComponent } from './chantier/planning/planning-decompte-show/planning-decompte-show.component';
import { PlanningDecompteAddComponent } from './chantier/planning/planning-decompte-add/planning-decompte-add.component';
import { PlanningDecompteListComponent } from './chantier/planning/planning-decompte-list/planning-decompte-list.component';
import { DecompteAddComponent } from './decompte/decompte-add/decompte-add.component';
import { DecompteListComponent } from './decompte/decompte-list/decompte-list.component';
import { DecompteShowComponent } from './decompte/decompte-show/decompte-show.component';
import { DecompteZeroAddComponent } from './decompte/decompte-zero-add/decompte-zero-add.component';
import { DecompteZeroListComponent } from './decompte/decompte-zero-list/decompte-zero-list.component';
import { RapportProjetAddComponent } from './suivi-projet/rapport/rapport-projet-add/rapport-projet-add.component';
import { RapportProjetListComponent } from './suivi-projet/rapport/rapport-projet-list/rapport-projet-list.component';
import { RapportProjetShowComponent } from './suivi-projet/rapport/rapport-projet-show/rapport-projet-show.component';
import { ProvisoireAddComponent } from './suivi-projet/pv-reception/provisoire/provisoire-add/provisoire-add.component';
import { ProvisoireListComponent } from './suivi-projet/pv-reception/provisoire/provisoire-list/provisoire-list.component';
import { ProvisoireShowComponent } from './suivi-projet/pv-reception/provisoire/provisoire-show/provisoire-show.component';
import { PartielleAddComponent } from './suivi-projet/pv-reception/partielle/partielle-add/partielle-add.component';
import { PartielleListComponent } from './suivi-projet/pv-reception/partielle/partielle-list/partielle-list.component';
import { PartielleShowComponent } from './suivi-projet/pv-reception/partielle/partielle-show/partielle-show.component';
import { DefinitiveAddComponent } from './suivi-projet/pv-reception/definitive/definitive-add/definitive-add.component';
import { DefinitiveListComponent } from './suivi-projet/pv-reception/definitive/definitive-list/definitive-list.component';
import { DefinitiveShowComponent } from './suivi-projet/pv-reception/definitive/definitive-show/definitive-show.component';
import { PlanningProjetListComponent } from './suivi-projet/planning-projet-list/planning-projet-list.component';
import { OldConstatAddComponent } from './suivi-projet/old-constat/old-constat-add/old-constat-add.component';
import { OldConstatListComponent } from './suivi-projet/old-constat/old-constat-list/old-constat-list.component';
import { OldConstatShowComponent } from './suivi-projet/old-constat/old-constat-show/old-constat-show.component';
import { DossierPaiementAddComponent } from './dossier-paiement/dossier-paiement-add/dossier-paiement-add.component';
import { DossierPaiementListComponent } from './dossier-paiement/dossier-paiement-list/dossier-paiement-list.component';
import { DossierPaiementShowComponent } from './dossier-paiement/dossier-paiement-show/dossier-paiement-show.component';
import { EvaluationProjetAddComponent } from './evaluation-projet/evaluation-projet-add/evaluation-projet-add.component';
import { EvaluationProjetShowComponent } from './evaluation-projet/evaluation-projet-show/evaluation-projet-show.component';
import { OrdreServiceAddComponent } from './ordre-service/ordre-service-add/ordre-service-add.component';
import { OrdreServiceListComponent } from './ordre-service/ordre-service-list/ordre-service-list.component';
import { OrdreServiceShowComponent } from './ordre-service/ordre-service-show/ordre-service-show.component';
import { DocumentProjetAddComponent } from './document-projet/document-projet-add/document-projet-add.component';
import { DocumentProjetListComponent } from './document-projet/document-projet-list/document-projet-list.component';
import { DocumentProjetShowComponent } from './document-projet/document-projet-show/document-projet-show.component';
import { DocumentProjetShowCommentComponent } from './document-projet/document-projet-show-comment/document-projet-show-comment.component';
import { DocumentProjetAddCommentComponent } from './document-projet/document-projet-add-comment/document-projet-add-comment.component';
import { AttachementListComponent } from './attachement/attachement-list/attachement-list.component';
import { AttachementAddComponent } from './attachement/attachement-add/attachement-add.component';
import { AttachementItineraireComponent } from './attachement/attachement-itineraire/attachement-itineraire.component';
import { AttachementShowComponent } from './attachement/attachement-show/attachement-show.component';
import { BailleurListComponent } from './parametre/bailleur/bailleur-list/bailleur-list.component';
import { BailleurAddComponent } from './parametre/bailleur/bailleur-add/bailleur-add.component';
import { BailleurShowComponent } from './parametre/bailleur/bailleur-show/bailleur-show.component';

@NgModule({
  declarations: [
    ProjetAddComponent,
    ProjetListComponent,
    ProjetShowComponent,
    PndAddComponent,
    PndListComponent,
    PndShowComponent,
    ProgrammeAddComponent,
    ProgrammeListComponent,
    ProgrammeShowComponent,
    GroupeProjetAddComponent,
    GroupeProjetListComponent,
    GroupeProjetShowComponent,
    DocumentAddComponent,
    DocumentListComponent,
    MembreProjetAddComponent,
    MembreProjetListComponent,
    MembreProjetShowComponent,
    MinistereAddComponent,
    MinistereListComponent,
    MinistereShowComponent,
    MaitreOeuvreAddComponent,
    MaitreOeuvreListComponent,
    MaitreOeuvreShowComponent,
    SuiviProjetComponent, //Suivi contrôle technique
    ConstatListComponent,
    ConstatAddComponent,
    ConstatShowComponent,
    ReunionAddComponent,
    ReunionListComponent,
    ReunionShowComponent,
    ParametreProjetComponent,
    ImpactAddComponent,
    ImpactListComponent,
    ImpactShowComponent,
    PvReunionAddComponent,
    PvReunionListComponent,
    PvReunionShowComponent,
    PvVisiteAddComponent,
    PvVisiteListComponent,
    PvVisiteShowComponent,
    VisiteAddComponent,
    VisiteListComponent,
    VisiteShowComponent,
    ChantierComponent,
    PvReunionAddComponent,
    PvReunionShowComponent,
    DqeComponent,
    PlanningProjetComponent,
    PlanningDecompteShowComponent,
    PlanningDecompteAddComponent,
    PlanningDecompteListComponent,
    DecompteAddComponent,
    DecompteListComponent,
    DecompteShowComponent,
    DecompteZeroAddComponent,
    DecompteZeroListComponent,
    RapportProjetAddComponent,
    RapportProjetListComponent,
    RapportProjetShowComponent,
    ProvisoireAddComponent,
    ProvisoireListComponent,
    ProvisoireShowComponent,
    PartielleAddComponent,
    PartielleListComponent,
    PartielleShowComponent,
    DefinitiveAddComponent,
    DefinitiveListComponent,
    DefinitiveShowComponent,
    PlanningProjetListComponent,
    OldConstatAddComponent,
    OldConstatListComponent,
    OldConstatShowComponent,
    DossierPaiementAddComponent,
    DossierPaiementListComponent,
    DossierPaiementShowComponent,
    EvaluationProjetAddComponent,
    EvaluationProjetShowComponent,
    OrdreServiceAddComponent,
    OrdreServiceListComponent,
    OrdreServiceShowComponent,
    DocumentProjetAddComponent,
    DocumentProjetListComponent,
    DocumentProjetShowComponent,
    DocumentProjetAddCommentComponent,
    DocumentProjetShowCommentComponent,
    AttachementListComponent,
    AttachementAddComponent,
    AttachementShowComponent,
    AttachementItineraireComponent,
    BailleurListComponent,
    BailleurAddComponent,
    BailleurShowComponent,
  ],
  imports: [
    SharedModule,
    ProjetRoutingModule
  ]
})
export class ProjetModule { }
