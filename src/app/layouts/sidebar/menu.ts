import { MenuItem } from "./menu.model";

export const MENU: MenuItem[] = [

    // === TITRE PRINCIPAL ===
    {
        id: 1,
        label: 'Menu',
        isTitle: true
    }, 

    // === TABLEAUX DE BORD ===
    {
        id: 10,
        label: 'Tableaux de bord',
        icon: 'ri-home-5-line',
        permission: 'MENU:DASHBOARD',
        subItems: [
            {
                id: 11,
                permission: 'MENU:DASHBOARD:DG',
                label: 'Direction Générale',
                link: '/admin/dashboard/direction',
                parentId: 10
            },
            {
                id: 12,
                permission: 'MENU:DASHBOARD:DIRECTEUR',
                label: 'Directeur',
                link: '/admin/dashboard/directeur',
                parentId: 10
            },
            {
                id: 13,
                permission: 'MENU:DASHBOARD:CHEF:DEPARTEMENT',
                label: 'Chef de departement',
                link: '/admin/dashboard/departement',
                parentId: 10
            },
             {
                id: 14,
                permission: 'MENU:DASHBOARD:CHEF:PROJET',
                label: 'Chef de projet',
                link: '/admin/dashboard/chef-projet',
                parentId: 10
            },
            
        ]
    },   

    // === VALIDATIONS ===
    {
        id: 20,
        label: 'Validations',
        icon: 'ri-check-double-fill',
        permission: 'MENU:VALIDATION',
        subItems: [
            // {
            //     id: 21,
            //     permission: 'MENU:VALIDATION:CONSEIL',
            //     label: 'Conseil d\'Administration',
            //     link: '/admin/validation/CONSEIL',
            //     parentId: 20
            // },
            {
                id: 22,
                permission: 'MENU:VALIDATION:DG',
                label: 'Direction générale',
                link: '/admin/validation/DG',
                parentId: 20
            },
            {
                id: 23,
                permission: 'MENU:VALIDATION:DAFC',
                label: 'Direction Financière',
                link: '/admin/validation/DAFC',
                parentId: 20
            },
            {
                id: 24,
                permission: 'MENU:VALIDATION:DRH',
                label: 'Direction des Ressources Humaines',
                link: '/admin/validation/DRH',
                parentId: 20
            },
            {
                id: 25,
                permission: 'MENU:VALIDATION:CONTROLLEUR:GESTION',
                label: 'Contrôle de Gestion',
                link: '/admin/validation/CONTROLEUR',
                parentId: 20
            },
            {
                id: 26,
                permission: 'MENU:VALIDATION:DMC',
                label: 'DCPM',
                link: '/admin/validation/DMC',
                parentId: 20
            },
            {
                id: 27,
                permission: 'MENU:VALIDATION:DIRECTEUR',
                label: 'Directeurs',
                link: '/admin/validation/DIRECTEUR',
                parentId: 20
            },
            {
                id: 28,
                permission: 'MENU:VALIDATION:RESPONSABLE:DEPARTEMENT',
                label: 'Responsable de département',
                link: '/admin/validation/DEPARTEMENT',
                parentId: 20
            },
            // {
            //     id: 29,
            //     permission: 'MENU:VALIDATION:RESPONSABLE:SERVICE',
            //     label: 'Responsable de service',
            //     link: '/admin/validation/service',
            //     parentId: 20
            // },
            {
                id: 30,
                permission: 'MENU:VALIDATION:CHEF:PROJET',
                label: 'Chef de projet',
                link: '/admin/validation/CHEF_PROJET',
                parentId: 20
            }
        ]
    },

    // === MES ACTIVITÉS ===
    {
        id: 40,
        label: 'Mes activités',
        icon: 'ti ti-activity',
        subItems: [
            {
                id: 41,
                label: 'Tableau de bord',
                link: '/admin/dashboard/toutagent',
                parentId: 9
            },
            // {
            //     id: 42,              
            //     label: 'Mes validations',
            //     link: '/',
            //     parentId: 40
            // },
            {
                id: 43,                
                label: 'Contrats',
                link: '/admin/gestion/contrats',
                parentId: 40
            },
            {
                id: 44,                
                label: 'Missions',
                link: '/admin/gestion/missions',
                parentId: 40
            },
            {
                id: 45,
                label: 'Demandes',
                parentId: 40,
                subItems: [
                    {
                        id: 451,
                        label: 'Absences',
                        link: '/admin/gestion/absence',
                        parentId: 45
                    },
                    {
                        id: 452,
                        label: 'Congés',
                        link: '/admin/gestion/conges',
                        parentId: 45
                    },
                    {
                        id: 453,
                        label: 'Attestations',
                        link: '/admin/gestion/attestations',
                        parentId: 45
                    },
                    {
                        id: 454,
                        label: 'Maintenances',
                        link: '/admin/gestion/maintenances',
                        parentId: 45
                    }
                ]
            },                      
            {
                id: 46,                
                label: 'Demande de besoin',
                link: '/admin/gestion/besoins',
                parentId: 40
            },
            {
                id: 47,
                label: 'Projet de type exécution',
                link: '/admin/gestion/projet',
                parentId: 40
            },
            {
                id: 48,                
                label: 'Elaboration du budget',
                link: '/',
                parentId: 40,
                subItems: [
                    {
                        id: 481,
                        permission: 'MENU:VALIDATION',
                        label: 'Plannification du budget',
                        link: '/admin/gestion/planning/budget',
                        parentId: 48
                    },
                    {
                        id: 482,
                        label: 'Saisie du budget',
                        link: '/admin/gestion/saisie/budget',
                        parentId: 48
                    }
                ]
            }
        ]
    },

    // === RESSOURCES HUMAINES ===
    {
        id: 100,
        label: 'RH',
        permission: 'MENU:RH',
        icon: 'ti ti-user-search',
        subItems: [
            {
                id: 101,
                label: 'Tableau de bord',
                permission: 'MENU:RH:DASHBOARD',                  
                link: '/admin/rh/dashboard',
                parentId: 100
            },
            {
                id: 102,
                label: 'Agents',
                permission: 'MENU:RH:AGENT',               
                link: '/admin/rh/agents',
                parentId: 100
            },
            {
                id: 103,
                label: 'Contrats',
                permission: 'MENU:RH:CONTRAT',               
                link: '/admin/rh/contrats',
                parentId: 100
            },
            {
                id: 104,
                label: 'Demandes',
                parentId: 100,
                subItems: [
                    {
                        id: 1041,
                        label: 'Absences',
                        link: '/admin/rh/demande/absences',
                        parentId: 104
                    },
                    {
                        id: 1042,
                        label: 'Congés',
                        link: '/admin/rh/demande/conges',
                        parentId: 104
                    },
                    {
                        id: 1043,
                        label: 'Attestations',
                        link: '/admin/rh/demande/attestations',
                        parentId: 104
                    }
                ]
            },
            {
                id: 105,
                label: 'Missions',
                permission: 'MENU:RH:MISSION',               
                link: '/admin/rh/missions',
                parentId: 100
            },
            {
                id: 106,
                label: 'Rapport',
                link: '/admin/rh/rapport/mission',
                parentId: 100
            },
            {
                id: 107,
                label: 'Paramètre',
                permission: 'MENU:RH:PARAMETRE',               
                link: '/admin/rh/parametre',
                parentId: 100
            }
        ]
    },

    // === PARC AUTOMOBILE ===
    {
        id: 200,
        label: 'Parc-auto',
        permission: 'MENU:PARC:AUTO',              
        icon: 'ti ti-steering-wheel',
        subItems: [
            {
                id: 201,
                label: 'Tableau de bord',
                permission: 'MENU:PARC:AUTO:DASHBOARD',               
                link: '/admin/parc/dashboard',
                parentId: 200
            },
            {
                id: 202,
                label: 'Flottes',
                permission: 'MENU:PARC:AUTO:FLOTTE',               
                parentId: 200,
                subItems: [
                    {
                        id: 2021,
                        label: 'Parc',           
                        link: '/admin/parc/flotte/parc',
                        parentId: 202
                    },
                    {
                        id: 2022,
                        label: 'Véhicules',
                        link: '/admin/parc/flotte/vehicule',
                        parentId: 202
                    },
                    {
                        id: 2023,
                        label: 'Contrôles',
                        link: '/admin/parc/flotte/controle',
                        parentId: 202
                    }
                ]
            },
            {
                id: 203,
                label: 'Assignations',
                permission: 'MENU:PARC:AUTO:ASSIGNATION',               
                link: '/admin/parc/assignation/mission',
                parentId: 200               
            },
            {
                id: 204,
                label: 'Administrations',
                permission: 'MENU:PARC:AUTO:ADMINISTRATION',
                parentId: 200,
                subItems: [
                    {
                        id: 2041,
                        label: 'Chauffeurs',
                        link: '/admin/parc/administration/chauffeurs',
                        parentId: 204
                    },
                    {
                        id: 2042,
                        label: 'Assurances',
                        link: '/admin/parc/administration/assurances',
                        parentId: 204
                    },                   
                    {
                        id: 2044,
                        label: 'Visites',
                        link: '/admin/parc/administration/visites',
                        parentId: 204
                    },
                    {
                        id: 2045,
                        label: 'Stationnements',
                        link: '/admin/parc/administration/stationnements',
                        parentId: 204
                    },
                    {
                        id: 2046,
                        label: 'Patentes',
                        link: '/admin/parc/administration/patentes',
                        parentId: 204
                    },
                    {
                        id: 2047,
                        label: 'Contraventions',
                        link: '/admin/parc/administration/contraventions',
                        parentId: 204
                    }
                ]
            },
             {
                id: 205,
                label: 'Vidanges',
                permission: 'MENU:PARC:AUTO:ADMINISTRATION',                
                link: '/admin/parc/administration/vidanges',
                parentId: 200
            },            
            {
                id: 208,
                label: 'Consommations',
                permission: 'MENU:PARC:AUTO:CONSOMATION',
                parentId: 200,
                subItems: [
                    {
                        id: 2051,
                        label: 'Carte-carburant',
                        link: '/admin/parc/consommation/carte-carburant',
                        parentId: 205
                    },
                    {
                        id: 2052,
                        label: 'Approvisionnement',
                        link: '/admin/parc/consommation/approvisionnement',
                        parentId: 205
                    },
                    {
                        id: 2053,
                        label: 'Approvisionnement mission',
                        link: '/admin/parc/consommation/approvisionnement-mission',
                        parentId: 205
                    },
                    {
                        id: 2054,
                        label: 'Transfert carte à carte',
                        link: '/admin/parc/consommation/transfert-carte',
                        parentId: 205
                    }
                ]
            },
            {
                id: 206,
                label: 'Maintenances',
                permission: 'MENU:PARC:AUTO:MAINTENANCE',
                link: '/admin/parc/maintenance/reparation',
                parentId: 200
            },
            {
                id: 207,
                permission: 'MENU:PARC:AUTO:PARAMETRE',
                label: 'Paramètre',
                link: '/admin/parc/parametre',
                parentId: 200
            }
        ]
    },

    // === FINANCE ===
    {
        id: 300,
        label: 'Finance',
        permission: 'MENU:TRESORERIE',
        icon: 'ri-coin-fill',
        subItems: [
            {
                id: 301,
                label: 'Trésorerie',
                permission: 'MENU:TRESORERIE',
                link: '',
                parentId: 300,
                subItems: [
                    {
                        id: 3011,
                        label: 'Trésorerie',
                        link: '/admin/finance/tresoreries',
                        parentId: 301
                    }
                ]
            },
            {
                id: 302,
                label: 'Facture et Paiement',
                permission: 'MENU:TRESORERIE:FACTURE_PAIEMENT',
                link: '/admin/finance/facture-paiement',
                parentId: 300
            },
            {
                id: 303,
                label: 'Paramètre',
                link: '/admin/finance/parametre',
                parentId: 300
            }
        ]
    },

    // === BUDGET ===
    {
        id: 400,
        label: 'Budget',
        permission: 'MENU:BUDGET',
        icon: 'ri-file-edit-line',
        subItems: [
            {
                id: 401,
                label: 'Tableau de Bord',
                permission: 'MENU:BUDGET:DASHBOARD',
                link: '/admin/budget/dashboard',                
                parentId: 400
            },
            {
                id: 402,
                label: 'Élaboration du budget',
                permission: 'MENU:BUDGET:ELABORATION',
                link: '/admin/budget/elaboration',
                parentId: 400
            },
            {
                id: 403,
                label: 'Exercice budgétaire',
                permission: 'MENU:BUDGET:EXERCICE',
                link: '/admin/budget/exercice',
                parentId: 400
            },
            {
                id: 404,
                label: 'Ligne budgétaire',
                permission: 'MENU:BUDGET:LIGNE',
                link: '/admin/budget/ligne',
                parentId: 400
            },
            {
                id: 405,
                label: 'Paramètre',
                permission: 'MENU:BUDGET:PARAMETRE',
                link: '/admin/budget/parametre',
                parentId: 400
            }
        ]
    },

    // === PROJETS ===
    {
        id: 500,
        permission: 'MENU:PROJET',
        label: 'Projets',
        icon: 'ti ti-road',
        subItems: [
            {
                id: 501,
                permission: 'MENU:PROJET:PROGRAMME',
                label: 'Programmes',
                link: '/admin/projet/programmes',
                parentId: 500
            },
            {
                id: 502,
                permission: 'MENU:PROJET:PND',
                label: 'PND',
                link: '/admin/projet/pnds',
                parentId: 500
            },
            {
                id: 503,
                permission: 'MENU:PROJET:GROUPE',
                label: 'Groupe de projets',
                link: '/admin/projet/groupes',
                parentId: 500
            },
            {
                id: 504,
                // permission: 'MENU:PROJET:PROJET',
                label: 'Projets',
                link: '/admin/projet/projets',
                parentId: 500
            },
            // {
            //     id: 505,
            //     label: 'Bordereau',
            //     permission: 'MENU:PROJET:BORDEREAU',
            //     link: '/admin/projets/bordereaux',
            //     parentId: 500
            // },
            {
                id: 506,
                label: 'Paramètre',     
                permission: 'MENU:PROJET:PARAMETRE',
                link: '/admin/projet/parametre',
                parentId: 500
            }
        ]
    },

    // === DCPM (Direction des Contrats et des Marchés Publics) ===
    {
        id: 600,
        label: 'DCPM',
        permission: 'MENU:DMC',
        icon: 'ti ti-building-store',
        subItems: [
            {
                id: 601,
                label: 'Tableau de bord',
                permission: 'MENU:DMC:DASHBOARD',
                link: '/admin/dmc/dashboard',
                parentId: 600
            },
            {
                id: 602,
                permission: 'MENU:DMC',
                label: 'Marchés et contrats',
                parentId: 600,
                subItems: [
                    {
                        id: 6024,
                        label: 'PPM',
                        link: '/admin/dmc/planning/passation',
                        parentId: 602
                    },
                    {
                        id: 6021,
                        label: 'Appels d\'offres',
                        link: '/admin/dmc/marche',
                        parentId: 602
                    },
                    {
                        id: 6022,
                        label: 'Contrats',
                        link: '/admin/dmc/contrat',
                        parentId: 602
                    },
                    /*{
                        id: 6023,
                        label: 'Lots',
                        link: '/admin/dmc/lot',
                        parentId: 602
                    },
                    {
                        id: 6024,
                        label: 'Planning marchés',
                        link: '/admin/dmc/planning/marches',
                        parentId: 602
                    }*/
                ]
            },
            {
                id: 603,
                label: 'Paramètre DCPM',
                icon: 'ti ti-settings',
                permission: 'MENU:DMC:PARAMETRE',
                link: '/admin/dmc/parametres',
                parentId: 600
            }
        ]
    },

    // === MOYENS GÉNÉRAUX ===
    {
        id: 700,
        label: 'Moyens géneraux',
        permission: 'MENU:MOYEN:GENERAUX',
        icon: 'ti ti-users-group',
        subItems: [
            {
                id: 701,
                label: 'Tiers',
                permission: 'MENU:TIERS:LISTE',
                link: '/admin/fournisseur/liste',
                parentId: 700
            },
            {
                id: 702,
                label: 'Articles',
                permission: 'MENU:RESSOURCE:LISTE',
                link: '/admin/ressources/ressources',
                parentId: 700
            },
            {
                id: 703,
                label: 'Gestion des demandes',
                permission: 'MENU:MOYEN:GENERAUX:BESOIN',
                link: '/admin/besoins',
                parentId: 700
            },
            {
                id: 704,
                label: 'Gestion des entrepots',
                permission: 'MENU:MOYEN:GENERAUX:STOCKS',
                link: '/admin/besoins/entrepot',
                parentId: 700
            }
        ]
    },

    // === PARAMÈTRES GÉNÉRAUX ===
    {
        id: 800,
        label: 'Paramètres géneraux',
        permission: 'MENU:RH',
        icon: 'ti ti-settings',
        link: '/admin/settings'
    },

    // === ALERTES ===
    {
        id: 30,
        permission: 'MENU:ALERTE:ZONE',
        label: 'Alerte Zone',
        icon: 'ti ti-bell',
        subItems: [
            {
                id: 31,
                label: 'Tableau de bord',                
                permission: 'MENU:ALERTE:DASHBOARD',
                link: '/admin/alerte-zone',
                parentId: 30
            },
            {
                id: 32,
                label: 'Alertes',
                permission: 'MENU:ALERTE',
                link: '/admin/alerte-zone/alertes',
                parentId: 30
            },
            {
                id: 32,
                label: 'Cartographie Alertes',
                permission: 'MENU:ALERTE:CARTOGRAPHIE',
                link: '/admin/alerte-zone/map',
                parentId: 30
            },
             {
                id: 27,
                label: 'Paramètre',
                permission: 'MENU:ALERTE:PARAMETRE',
                link: '/admin/alerte-zone/settings',
                parentId: 30
            }
        ]
    },

    // === TITRE SÉCURITÉ ===
    {
        id: 900,
        label: 'Sécurité',
        permission: 'MENU:SECURITE',
        isTitle: true,
    },

    // === SÉCURITÉ ===
    {
        id: 901,
        label: 'Sécurité',
        permission: 'MENU:SECURITE',
        icon: 'ri-shield-keyhole-line',
        subItems: [
            {
                id: 9011,
                label: 'Utilisateurs',
                link: '/admin/security/users',
                parentId: 901
            },
            {
                id: 9012,
                label: 'Permissions',
                link: '/admin/security/permissions',
                parentId: 901
            },
            {
                id: 9013,
                label: 'Historiques',
                permission: 'MENU:SECURITE:HISTORIQUES',
                link: '/admin/security/histories',
                parentId: 901
            },
            {
                id: 9014,
                label: 'Utilisateurs bloqués',
                permission: 'MENU:SECURITE:BLOQUES',
                link: '/admin/security/lockeds',
                parentId: 901
            }
        ]
    },    

    // === TITRE GESTION DES FICHIERS ===
    {
        id: 950,
        permission: 'MENU:GESTION:FICHIER',
        label: 'Gestion des fichiers',
        isTitle: true
    },

    // === GESTION DES FICHIERS ===
    {                                                                                                                                            
        id: 951,
        permission: 'MENU:GESTION:FICHIER',                                                                                                                            
        label: 'Gestion des fichiers',  
        icon: 'ti ti-folders',                                                                                                                   
        link: '/admin/gestion-fichier'                                                                                                          
    }

]






