import { FournisseurListComponent } from './fournisseur/fournisseur-list/fournisseur-list.component';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FournisseurRoutingModule } from './fournisseur-routing.module';
import { FournisseurAddComponent } from './fournisseur/fournisseur-add/fournisseur-add.component';
import { RouterModule } from '@angular/router';
import { SharedModule } from '@shared/shared.module';
import { CommandAddComponent } from './commande/command-add/command-add.component';
import { CommandListComponent } from './commande/command-list/command-list.component';
import { CommandShowComponent } from './commande/command-show/command-show.component';
import { FactureShowComponent } from './facture/facture-show/facture-show.component';
import { FactureListComponent } from './facture/facture-list/facture-list.component';
import { PaiementListComponent } from './paiement/paiement-list/paiement-list.component';
import { PaiementShowComponent } from './paiement/paiement-show/paiement-show.component';
import { PaiementAddComponent } from './paiement/paiement-add/paiement-add.component';
import { FichierListComponent } from './fichier/fichier-list/fichier-list.component';
import { BordereauPrixAddComponent } from './bordereau-prix/bordereau-prix-add/bordereau-prix-add.component';
import { LivraisonListComponent } from './livraison/livraison-list/livraison-list.component';
import { LivraisonShowComponent } from './livraison/livraison-show/livraison-show.component';
import { DemandeListComponent } from './demande/demande-list/demande-list.component';
import { DemandeAddComponent } from './demande/demande-add/demande-add.component';
import { DemandeShowComponent } from './demande/demande-show/demande-show.component';
import { DevisAddComponent } from './devis/devis-add/devis-add.component';
import { DevisListComponent } from './devis/devis-list/devis-list.component';
import { DevisShowComponent } from './devis/devis-show/devis-show.component';
// import { CategorieShowComponent } from './categorie/categorie-show/categorie-show.component';
// import { CategorieListComponent } from './categorie/categorie-list/categorie-list.component';
import { CategorieAddComponent } from './categorie/categorie-add/categorie-add.component';
import { CorpsMetierAddComponent } from './corps-metier/corps-metier-add/corps-metier-add.component';
import { CorpsMetierListComponent } from './corps-metier/corps-metier-list/corps-metier-list.component';
import { CorpsMetierShowComponent } from './corps-metier/corps-metier-show/corps-metier-show.component';
import { FournisseurShowComponent } from './fournisseur/fournisseur-show/fournisseur-show.component';
import { DashboardsModule } from '@pages/dashboards/dashboards.module';
import { DemandeListOneComponent } from './demande/demande-list-one/demande-list-one.component';
import { LivraisonAddComponent } from './livraison/livraison-add/livraison-add.component';
import { UploadsComponent } from './instructions/uploads/uploads.component';
import { PersonnelComponent } from './instructions/personnel/personnel.component';
import { BpuComponent } from './instructions/bpu/bpu.component';
import { QualifiactionComponent } from './instructions/qualifiaction/qualifiaction.component';
// import { BailleurListComponent } from './bailleur/bailleur-list/bailleur-list.component';
// import { BailleurShowComponent } from './bailleur/bailleur-show/bailleur-show.component';
// import { TiersShowComponent } from './tiers/tiers-show/tiers-show.component';
import { PrimatureAddComponent } from './primature/primature-add/primature-add.component';
import { PrimatureShowComponent } from './primature/primature-show/primature-show.component';
import { PrimatureListComponent } from './primature/primature-list/primature-list.component';
import { PagdsAddComponent } from './pagds/pagds-add/pagds-add.component';
import { PagdsShowComponent } from './pagds/pagds-show/pagds-show.component';
import { PagdsListComponent } from './pagds/pagds-list/pagds-list.component';
import { ProjetModule } from '../projet/projet.module';
import { NgxPermissionsModule } from 'ngx-permissions';
import { FactureModule } from './facture/facture.module';
import { DashBoardComponent } from './dash-board/dash-board.component';
import { OrdreAddComponent } from './ordre/ordre-add/ordre-add.component';
import { OrdreListComponent } from './ordre/ordre-list/ordre-list.component';
import { OrdreShowComponent } from './ordre/ordre-show/ordre-show.component';
import { ContratAddComponent } from './contrat/contrat-add/contrat-add.component';
import { ContratListComponent } from './contrat/contrat-list/contrat-list.component';
import { ContratShowComponent } from './contrat/contrat-show/contrat-show.component';
import { AuditeurAddComponent } from './auditeur/auditeur-add/auditeur-add.component';
import { AuditeurListComponent } from './auditeur/auditeur-list/auditeur-list.component';
import { AuditeurShowComponent } from './auditeur/auditeur-show/auditeur-show.component';
import { TypeTaxeAddComponent } from './type-taxe/type-taxe-add/type-taxe-add.component';
import { ReceptionAddComponent } from './reception/reception-add/reception-add.component';
import { TypeTaxeListComponent } from './type-taxe/type-taxe-list/type-taxe-list.component';
import { ReceptionListComponent } from './reception/reception-list/reception-list.component';
import { ReceptionShowComponent } from './reception/reception-show/reception-show.component';
import { DemandeGanttComponent } from './demande/demande-gantt/demande-gantt.component';
// import { DevisValidationComponent } from './devis/devis-validation/devis-validation.component';
import { CertificatListComponent } from './certificat/certificat-list/certificat-list.component';
import { CertificatShowComponent } from './certificat/certificat-show/certificat-show.component';
// import { FournisseurModComponent } from './fournisseur/fournisseur-mod/fournisseur-mod.component';
import { BordereauPrixListComponent } from './bordereau-prix/bordereau-prix-list/bordereau-prix-list.component';
import { BordereauPrixShowComponent } from './bordereau-prix/bordereau-prix-show/bordereau-prix-show.component';

@NgModule({
  declarations: [
    DevisAddComponent,
    DevisListComponent,
    DevisShowComponent,
    CommandAddComponent,
    DemandeAddComponent,
    DemandeListComponent,
    DemandeShowComponent,
    DemandeListOneComponent,
    CommandListComponent,
    CommandShowComponent,
    FactureShowComponent,
    FactureListComponent,
    PaiementAddComponent,
    FichierListComponent,
    PaiementListComponent,
    CategorieAddComponent,
    PaiementShowComponent,
    // CategorieShowComponent,
    // CategorieListComponent,
    LivraisonListComponent,
    LivraisonShowComponent,
    CorpsMetierAddComponent,
    FournisseurAddComponent,
    FournisseurShowComponent,
    CorpsMetierListComponent,
    CorpsMetierShowComponent,
    FournisseurListComponent,
    BordereauPrixAddComponent,
    BordereauPrixListComponent,
    BordereauPrixShowComponent,
    DemandeListOneComponent,
    LivraisonAddComponent,
    UploadsComponent,
    PersonnelComponent,
    BpuComponent,
    QualifiactionComponent,
    // TiersShowComponent,
    PrimatureAddComponent,
    PrimatureShowComponent,
    PrimatureListComponent,
    PagdsAddComponent,
    PagdsShowComponent,
    PagdsListComponent,
    AuditeurAddComponent,
    AuditeurListComponent,
    AuditeurShowComponent,
    DashBoardComponent,
    OrdreAddComponent,
    OrdreListComponent,
    OrdreShowComponent,
    ContratAddComponent,
    ContratListComponent,
    ContratShowComponent,
    // FournisseurModComponent,
    TypeTaxeAddComponent,
    TypeTaxeListComponent,
    // DevisValidationComponent,
    ReceptionListComponent,
    ReceptionAddComponent,
    ReceptionShowComponent,
    DemandeGanttComponent,
    CertificatListComponent,
    CertificatShowComponent
  ],
  imports: [
    CommonModule,
    FournisseurRoutingModule,
    RouterModule,
    SharedModule,
    DashboardsModule,
    ProjetModule,
    NgxPermissionsModule,
    FactureModule
  ],
  exports: [
    DevisListComponent,
    FactureListComponent,
    DemandeListComponent,    
    FichierListComponent,
    PaiementListComponent,
    LivraisonListComponent,
    // CategorieListComponent,
    CorpsMetierListComponent,
    BordereauPrixListComponent,
    DemandeListOneComponent,
    PersonnelComponent,
    UploadsComponent,
    PersonnelComponent,
    BpuComponent,
    // TiersShowComponent,
    AuditeurAddComponent,
    AuditeurListComponent,
    AuditeurShowComponent,
    DashBoardComponent,
    // DevisValidationComponent,
    ReceptionListComponent,
    ReceptionAddComponent,
    ReceptionShowComponent,
    DemandeGanttComponent,
    CertificatListComponent,
    CertificatShowComponent
  ],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA,
    NO_ERRORS_SCHEMA
  ],
})
export class FournisseurModule { }
