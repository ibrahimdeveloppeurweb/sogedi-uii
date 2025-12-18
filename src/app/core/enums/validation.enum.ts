export enum ValidationEnum {
  DG = 'Directeur Général',
  DGA = 'Directeur Général Adjoint',
  DAFC = 'Directeur Financier Comptable',
  CONSEIL = "Conseil d'Administration",
  CONTROLEUR = 'Contrôleur de Gestion',
  DMC = 'Directeur des Marchés et Contrats',
  SAP_MOD = 'SAP MOD',
  DRH = 'Directeur des Ressources Humaines',
  COJO = 'COJO',
  DIRECTEUR = 'Directeur',
  DEPARTEMENT = 'Chef de Département',
  SERVICE = 'Chef de Service',
  CHEF_PROJET = 'Chef de Projet',
  MISSION_CONTROLE = 'Mission de Contrôle',
  // DPP = 'Directeur Partenariats et Prospective',
  COORDONATEUR = 'Coordonnateur',
}

export enum ValidationApiRouteEnum {
  DG = 'dg',
  DGA = 'dga',
  DAFC = 'dafc',
  DMC = 'dmc',
  CONTROLEUR = 'controlleur',
  DRH = 'drh',
  COJO = 'cojo', //A revoir
  DIRECTEUR = 'directeur',
  DEPARTEMENT = 'departement',
  SERVICE = 'service',
  CHEF_PROJET = 'chef/projet',
  MISSION_CONTROLE = 'mission_controle',
  AGENT = 'agent', //A revoir
  COORDONATEUR = 'unite',
  CONSEIL = "conseil",
  SAP_MOD = 'sapmod',
  CABINET_ETUDE = 'cabinet_etude', //A revoir
}

export enum DashboardRouteEnum {
  DG = 'dg',
  DGA = 'dga',
  DAFC = 'dafc',
  DMC = 'dmc',
  CONTROLEUR = 'controlleur',
  DRH = 'drh',
  COJO = 'cojo', //A revoir
  DIRECTEUR = 'directeur',
  DEPARTEMENT = 'departement',
  SERVICE = 'service',
  CHEF_PROJET = 'chef/projet',
  MISSION_CONTROLE = 'mission_controle',
  AGENT = 'agent', //A revoir
  COORDONATEUR = 'unite',
  CONSEIL = "conseil",
  SAP_MOD = 'sapmod',
  CABINET_ETUDE = 'cabinet_etude', //A revoir
}

// export const ValidationsConstants = [
//   { key: "absence", value: "ABSENCE", title: "Absences" },
//   { key: "attachP", value: "ATTACHEMENT_PROJET", title: "Attachements projets" },
//   { key: "autresPv", value: "AUTRE_PV", title: "Autres PV" },
//   { key: "avenantProjet", value: "AVENANT_PROJET", title: "Avenants projets" },
//   { key: "beneficiaires", value: "BENEFICIAIRE", title: "Bénéficiaires" },
//   { key: "biens", value: "BIEN", title: "Biens" },
//   { key: "budget", value: "BUDGET", title: "Budgets" },
//   { key: "caution", value: "CAUTION", title: "Cautions" },
//   { key: "commande", value: "COMMANDE", title: "Commandes" },
//   { key: "compensations", value: "COMPENSATION", title: "Compensations" },
//   { key: "conges", value: "CONGES", title: "Congés" },
//   { key: "constat", value: "CONSTAT", title: "Constats" },
//   { key: "contrat", value: "CONTRAT", title: "Contrats" },
//   { key: "contratM", value: "CONTRAT_MARCHE", title: "Contrats marchés" },
//   { key: "course", value: "COURSE", title: "Courses" },
//   { key: "dao", value: "DAO", title: "DAO" },
//   { key: "declassement", value: "DECLASSEMENT", title: "Déclassements" },
//   { key: "decompte", value: "DECOMPTE", title: "Décomptes" },
//   { key: "devis", value: "DEVIS", title: "Devis" },
//   { key: "devisTiers", value: "DEVIS_TIERS", title: "Devis tiers" },
//   { key: "dossier", value: "DOSSIER", title: "Dossiers" },
//   { key: "dqProjet", value: "DQ_PROJET", title: "DQ projets" },
//   { key: "dqeProjet", value: "DQE_PROJET", title: "DQE projets" },
//   { key: "evaluation", value: "EVALUATION", title: "Évaluations" },
//   { key: "facturesP", value: "FACTURE_PROJET", title: "Factures projets" },
//   { key: "indemnisations", value: "INDEMNISATION", title: "Indemnisations" },
//   { key: "mission", value: "MISSION", title: "Missions" },
//   { key: "os", value: "OS", title: "Ordres de services" },
//   { key: "paiementsP", value: "PAIEMENT_PROJET", title: "Paiements projets" },
//   { key: "plMi", value: "PLAN_MISSION", title: "Plans de mission" },
//   { key: "plCon", value: "PLANIFICATION_CONGES", title: "Planifications de congés" },
//   { key: "planningBudget", value: "PLANNING_BUDGET", title: "Plannings budgétaires" },
//   { key: "planningDqeP", value: "PLANNING_PROJET", title: "Plannings projets" },
//   { key: "programmes", value: "PROGRAMME_MOD", title: "Programmes MOD" },
//   { key: "prolongements", value: "PROLONGEMENT", title: "Prolongements" },
//   { key: "pvAteliers", value: "PV_ATELIER", title: "PV d'atelier" },
//   { key: "pvReceptionDefinitives", value: "PV_RECEPTION_DIFINITIVE", title: "PV de réception définitive" },
//   { key: "pvReceptionPartielles", value: "PV_RECEPTION_PARTIELLE", title: "PV de réception partielle" },
//   { key: "pvReceptionProvisoires", value: "PV_RECEPTION_PROVISOIRE", title: "PV de réception provisoire" },
//   { key: "pvReunions", value: "PV_REUNION", title: "PV de réunion" },
//   { key: "pvSeminaires", value: "PV_SEMINAIRE", title: "PV de séminaire" },
//   { key: "pvVisites", value: "PV_VISITE", title: "PV de visite" },
//   { key: "rapportsM", value: "RAPPORT_MISSION", title: "Rapports de mission" },  
//   { key: "rapportP", value: "RAPPORT_PROJET", title: "Rapports projets" },
//   { key: "reception", value: "RECEPTION", title: "Réceptions" },
//   { key: "valorisations", value: "VALORISATION", title: "Valorisations" },
//   { key: "cotation", value: "QUOTATION", title: "Quotations" },
//   { key: "plan", value: "PLAN_OFFRE", title: "Plans d'offre" },
//   { key: "dq", value: "DEVIS_QUANTITATIF", title: "Devis quantitatifs" },
//   { key: "arrete", value: "ARRETE", title: "Arrêtés" },
//   { key: "ep", value: "EP", title: "Étas de paiements" },
//   { key: "facturations", value: "SAPMOD_FACTURATION", title: "Facturations SAPMOD" },
// ];


export const ValidationsConstants = [
  {
    key: "absence",
    value: "ABSENCE",
    title: "Absences",
    permissions: ["ABSENCE", "ABSENCE_CONSEIL", "ABSENCE_COORDINATION", "ABSENCE_MOYEN_GENERAUX", "ABSENCE_CONSEIL_MOYEN_GENERAUX", "ABSENCE_COORDINATION_MOYEN_GENERAUX"]
  },
  {
    key: "attachP",
    value: "ATTACHEMENT_PROJET",
    title: "Attachements projets",
    permissions: ["ATTACHEMENT_PROJET"]
  },
  {
    key: "autresPv",
    value: "AUTRE_PV",
    title: "Autres PV",
    permissions: ["AUTRE_PV"]
  },
  {
    key: "avenantProjet",
    value: "AVENANT_PROJET",
    title: "Avenants projets",
    permissions: ["AVENANT_PROJET"]
  },
  {
    key: "beneficiaires",
    value: "BENEFICIAIRE",
    title: "Bénéficiaires",
    permissions: []
  },
  {
    key: "biens",
    value: "BIEN",
    title: "Biens",
    permissions: []
  },
  {
    key: "budget",
    value: "BUDGET",
    title: "Budgets",
    permissions: ["BUDGET"]
  },
  {
    key: "caution",
    value: "CAUTION",
    title: "Cautions",
    permissions: ["CAUTION"]
  },
  {
    key: "commande",
    value: "COMMANDE",
    title: "Commandes",
    permissions: ["COMMANDE"]
  },
  {
    key: "compensations",
    value: "COMPENSATION",
    title: "Compensations",
    permissions: ["COMPENSATION"]
  },
  {
    key: "conges",
    value: "CONGES",
    title: "Congés",
    permissions: ["DEMANDE_CONGES_CONSEIL", "DEMANDE_CONGES_PLANIFIE", "DEMANDE_CONGES_SPONTANEE", "DEMANDE_CONGES_COORDINATION"]
  },
  {
    key: "constat",
    value: "CONSTAT",
    title: "Constats",
    permissions: ["CONSTAT"]
  },
  {
    key: "contrat",
    value: "CONTRAT",
    title: "Contrats",
    permissions: ["CONTRAT"]
  },
  {
    key: "contratM",
    value: "CONTRAT_MARCHE",
    title: "Contrats marchés",
    permissions: ["CONTRAT_MARCHE"]
  },
  {
    key: "course",
    value: "COURSE",
    title: "Courses",
    permissions: ["COURSE"]
  },
  {
    key: "marche",
    value: "OFFRE",
    title: "Marchés (AO)",
    // permissions: ["OFFRE"]
    permissions: []
  },
  {
    key: "declassement",
    value: "DECLASSEMENT",
    title: "Déclassements",
    permissions: ["DECLASSEMENT"]
  },
  {
    key: "decompte",
    value: "DECOMPTE",
    title: "Décomptes",
    permissions: ["DECOMPTE"]
  },
  {
    key: "devis",
    value: "DEVIS",
    title: "Devis",
    permissions: ["DEVIS"]
  },
  {
    key: "devisTiers",
    value: "DEVIS_TIERS",
    title: "Devis tiers",
    permissions: ["DEVIS_TIERS"]
  },
  {
    key: "devisQuantitatifs",
    value: "DEVIS_QUANTITATIF",
    title: "Devis quantitatifs estimatifs",
    permissions: ["DEVIS_QUANTITATIF"]
  },
  {
    key: "dossier",
    value: "DOSSIER",
    title: "Dossiers",
    permissions: ["DOSSIER"]
  },
  {
    key: "dqProjet",
    value: "DQ_PROJET",
    title: "DQ projets",
    permissions: []
  },
  {
    key: "dqeProjet",
    value: "DQE_PROJET",
    title: "DQE projets",
    permissions: ["DQE_PROJET"]
  },
  {
    key: "evaluation",
    value: "EVALUATION",
    title: "Évaluations",
    permissions: ["EVALUATION"]
  },
  {
    key: "factureMod",
    value: "FACTURE_MOD",
    title: "Factures MOD",
    permissions: ["FACTURE_MOD"]
  },
   {
    key: "attestations",
    value: "ATTESTATION",
    title: "Attestations",
    permissions: ["ATTESTATION"]
  },
  {
    key: "facturesP",
    value: "FACTURE_PROJET",
    title: "Factures projets",
    permissions: ["FACTURE_PROJET"]
  },
  {
    key: "indemnisations",
    value: "INDEMNISATION",
    title: "Indemnisations",
    permissions: ["INDEMNISATION"]
  },
  {
    key: "mission",
    value: "MISSION",
    title: "Missions",
    permissions: ["DEMANDE_MISSION_CONSEIL", "DEMANDE_MISSION_PLANIFIE", "DEMANDE_MISSION_SPONTANEE", "DEMANDE_MISSION_UNITE_COORDINATION"]
  },
  {
    key: "os",
    value: "OS",
    title: "Ordres de services",
    // permissions: ["OS"]
    permissions: []
  },
  {
    key: "paiementsP",
    value: "PAIEMENT_PROJET",
    title: "Paiements projets",
    permissions: ["PAIEMENT_PROJET"]
  },
  {
    key: "plMi",
    value: "PLAN_MISSION",
    title: "Plans de mission",
    permissions: ["PLANIFICATION_MISSION_UNITE", "PLANIFICATION_MISSION_CONSEIL", "PLANIFICATION_MISSION_DIRECTION", "PLANIFICATION_MISSION_DEPARTEMENT"]
  },
  {
    key: "plCon",
    value: "PLANIFICATION_CONGES",
    title: "Planifications de congés",
    permissions: ["PLANIFICATION_CONGES"]
  },
  {
    key: "budget",
    value: "BUDGET",
    title: "Budgets",
    permissions: []    
  },
  {
    key: "planningBudget",
    value: "PLANNING_BUDGET",
    title: "Plannings budgétaires",
    permissions: []
  },
  {
    key: "planningDqeP",
    value: "PLANNING_PROJET",
    title: "Plannings projets",
    permissions: ["PLANNING_PROJET"]
  },
  {
    key: "programmes",
    value: "PROGRAMME_MOD",
    title: "Programmes MOD",
    permissions: ["PROGRAMME_MOD"]
  },
  {
    key: "prolongements",
    value: "PROLONGEMENT",
    title: "Prolongements",
    permissions: ["PROLONGEMENT_MISSION"]
  },
  {
    key: "pvAteliers",
    value: "PV_ATELIER",
    title: "PV d'atelier",
    permissions: ["PV_ATELIER"]
  },
  {
    key: "pvReceptionDefinitives",
    value: "PV_RECEPTION_DIFINITIVE",
    title: "PV de réception définitive",
    permissions: ["PV_RECEPTION_DIFINITIVE"]
  },
  {
    key: "pvReceptionPartielles",
    value: "PV_RECEPTION_PARTIELLE",
    title: "PV de réception partielle",
    permissions: ["PV_RECEPTION_PARTIELLE"]
  },
  {
    key: "pvReceptionProvisoires",
    value: "PV_RECEPTION_PROVISOIRE",
    title: "PV de réception provisoire",
    permissions: ["PV_RECEPTION_PROVISOIRE"]
  },
  {
    key: "pvReunions",
    value: "PV_REUNION",
    title: "PV de réunion",
    permissions: ["PV_REUNION"]
  },
  {
    key: "pvSeminaires",
    value: "PV_SEMINAIRE",
    title: "PV de séminaire",
    permissions: ["PV_SEMINAIRE"]
  },
  {
    key: "pvVisites",
    value: "PV_VISITE",
    title: "PV de visite",
    permissions: ["PV_VISITE"]
  },
  {
    key: "rapportsM",
    value: "RAPPORT_MISSION",
    title: "Rapports de mission",
    permissions: ["MISSION_RAPPORT"]
  },
  {
    key: "rapportP",
    value: "RAPPORT_PROJET",
    title: "Rapports projets",
    permissions: ["RAPPORT_PROJET"]
  },
  {
    key: "reception",
    value: "RECEPTION",
    title: "Réceptions",
    permissions: ["RECEPTION"]
  },
  {
    key: "valorisations",
    value: "VALORISATION",
    title: "Valorisations",
    permissions: ["VALORISATION"]
  },
  {
    key: "cotation",
    value: "QUOTATION",
    title: "Quotations",
    permissions: ["QUOTATION"]
  },
  {
    key: "plan",
    value: "PLAN_OFFRE",
    title: "Plans d'offre",
    permissions: ["PLAN_OFFRE"]
  },
  {
    key: "dq",
    value: "DEVIS_QUANTITATIF",
    title: "Devis quantitatifs",
    permissions: ["DEVIS_QUANTITATIF"]
  },
  {
    key: "arrete",
    value: "ARRETE",
    title: "Arrêtés",
    permissions: ["ARRETE"]
  },
  {
    key: "ep",
    value: "EP",
    title: "Étas de paiements",
    permissions: ["EP"]
  },
  {
    key: "facturations",
    value: "SAPMOD_FACTURATION",
    title: "Facturations SAPMOD",
    permissions: ["FACTURE_MOD", "SAPMOD_FACTURATION"]
  },
  {
    key: "besoinsM",
    value: "BESOINS_M",
    title: "Demande de besoins",
    permissions: []
  },
//   { key: "rapportsM", value: "RAPPORT_MISSION", title: "Rapports de mission" },  

];

