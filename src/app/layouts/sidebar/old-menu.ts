import { MenuItem } from "./menu.model";

export const OLDMENU: MenuItem[] = [
    {
        id: 1,
        label: 'Menu',
        isTitle: true
    },
    //Dashboard
    // {
    //     id: 2,
    //     label: 'Tableau de bord',
    //     icon: 'ti ti-brand-google-home',
    //     subItems: [
    //         {
    //             id: 3,
    //             label: 'Direction Générale',
    //             link: '/',
    //             parentId: 2
    //         },
    //         {
    //             id: 3,
    //             label: 'Directeur',
    //             link: '/',
    //             parentId: 2
    //         },
    //         {
    //             id: 3,
    //             label: 'DTZ',
    //             link: '/',
    //             parentId: 2
    //         },
    //         {
    //             id: 3,
    //             label: 'Coordonnateur',
    //             link: '/',
    //             parentId: 2
    //         },
    //         {
    //             id: 3,
    //             label: 'Chef de département',
    //             link: '/',
    //             parentId: 2
    //         },
    //         {
    //             id: 3,
    //             label: 'Chef de projet',
    //             link: '/',
    //             parentId: 2
    //         }
    //     ]
    // },
    
    //Validation
    {
        id: 4,
        label: 'Validations',
        icon: 'ri-check-double-fill',
        subItems: [
            {
                id: 7,
                label: 'Direction générale',
                link: '/admin/validation/DG',
                parentId: 4
            },
            {
                id: 7,
                label: 'Direction Générale Adjointe',
                link: '/admin/validation/DGA',
                parentId: 4
            },
            {
                id: 7,
                label: 'Direction Financière',
                link: '/admin/validation/DAFC',
                parentId: 4
            },
             {
                id: 7,
                label: 'Direction des Ressources Humaines',
                link: '/admin/validation/DRH',
                parentId: 4
            },
            {
                id: 7,
                label: 'Conseil d\'Administration',
                link: '/admin/validation/CONSEIL',
                parentId: 4
            },
            {
                id: 7,
                label: 'Contrôle de Gestion',
                link: '/admin/validation/CONTROLLEUR',
                parentId: 4
            },
           
            // {
            //     id: 7,
            //     label: 'SAP MOD',
            //     link: '/admin/validation/SAP_MOD',
            //     parentId: 4
            // },
            // {
            //     id: 7,
            //     label: 'DMC',
            //     link: '/admin/validation/DMC',
            //     parentId: 4
            // },
        ]
    },

    // Activités
    {
        id: 6,
        label: 'Mes activités',
        icon: 'ti ti-activity',
        subItems: [
            {
                id: 7,
                label: 'Tableau de bord',
                link: '/',
                parentId: 6
            },
            {
                id: 7,
                label: 'Mes validations',
                link: '/',
                parentId: 6
            },
            {
                id: 7,
                label: 'Contrats',
                link: '/',
                parentId: 6
            },
            {
                id: 7,
                label: 'Missions',
                link: '/',
                parentId: 6
            },
            {
                id: 7,
                label: 'Demandes',
                link: '/admin/gestion/absence',
                parentId: 6
            },
            {
                id: 7,
                label: 'Demande de maintenance',
                link: '/',
                parentId: 6
            }
            ,
            {
                id: 7,
                label: 'Demande de besoin',
                link: '/',
                parentId: 6
            },
            {
                id: 7,
                label: 'Projet de type exécution',
                link: '/',
                parentId: 6
            }
            // ,
            // {
            //     id: 7,
            //     label: 'Elaboration Budget',
            //     link: '/',
            //     parentId: 6
            // },
            // {
            //     id: 7,
            //     label: 'Traitement de plainte',
            //     link: '/',
            //     parentId: 6
            // }
        ]
    },

    //Indemnisations
    // {
    //     id: 4,
    //     label: 'Indemnisations',
    //     icon: 'ti ti-brand-google-home',
    //     subItems: [
    //         {
    //             id: 5,
    //             label: "Tableau de bord",
    //             link: "/dashboard/indemnisation",
    //             parentId: 2
    //         },
    //         {
    //             id: 6,
    //             label: "PAR",
    //             link: "/indemnisations/par",
    //             parentId: 2
    //         },
    //         {
    //             id: 7,
    //             label: "PAP(s)",
    //             link: "/indemnisations/pap",
    //             parentId: 2
    //         },
    //         {
    //             id: 8,
    //             label: "Biens",
    //             link: "/indemnisations/bien",
    //             parentId: 2
    //         },
    //     ]
    // },

    //Indemnisations
    // {
    //     id: 4,
    //     label: 'Indemnisations',
    //     icon: 'ti ti-brand-google-home',
    //     subItems: [
    //         {
    //             id: 5,
    //             label: "Tableau de bord",
    //             link: "/dashboard/indemnisation",
    //             parentId: 2
    //         },
    //         {
    //             id: 6,
    //             label: "PAR",
    //             link: "/indemnisations/par",
    //             parentId: 2
    //         },
    //         {
    //             id: 7,
    //             label: "PAP(s)",
    //             link: "/indemnisations/pap",
    //             parentId: 2
    //         },
    //         {
    //             id: 8,
    //             label: "Biens",
    //             link: "/indemnisations/bien",
    //             parentId: 2
    //         },
    //     ]
    // },
     // RH
    {
        id: 8,
        label: 'RH',
        icon: 'ti ti-user-search',
        subItems: [
            {
                id: 7,
                label: 'Tableau de bord',
                link: '/admin/',
                parentId: 8
            },
            {
                id: 7,
                label: 'Agents',
                link: '/admin/rh/agents',
                parentId: 8
            },
            {
                id: 8,
                label: 'Contrats',
                link: '/admin/rh/contrats',
                parentId: 8
            },
            {
                id: 9,
                label: 'Demandes',
                parentId: 8,
                subItems: [
                    {
                        id: 10,
                        label: 'Absences',
                        link: '/admin/rh/demande/absences',
                        parentId: 9
                    },
                    {
                        id: 11,
                        label: 'Congés',
                        link: '/admin/rh/demande/conges',
                        parentId: 9
                    }
                ]
            },
            {
                id: 7,
                label: 'Missions',
                link: '/admin/rh/missions',
                parentId: 8
            },
            // {
            //     id: 7,
            //     label: 'Demandes d’explications',
            //     link: '/admin/',
            //     parentId: 8
            // },
            {
                id: 7,
                label: 'Rapport',
                link: '/admin/',
                parentId: 8
            }
            ,
            {
                id: 7,
                label: 'Paramètre',
                link: '/admin/rh/parametre',
                parentId: 8
            }
        ]
    },

    //QUALITE
    {
        id: 9,
        label: 'Qualité',
        icon: 'ti ti-rosette',
        subItems: [
            {
                id: 10,
                label: 'Mission',
                link: '/admin/qualite/mission-risque',
                parentId: 9
            }
        ]
    },

    //PARC AUTO
    {
        id: 11,
        label: 'Parc-auto',
        icon: 'ti ti-steering-wheel',
        subItems: [
            {
                id: 12,
                label: 'Tableau de bord',
                link: '/',
                parentId: 11
            },
            {
                id: 12,
                label: 'Flottes',
                subItems: [
                    {
                        id: 13,
                        label: 'Parc',
                        link: '/admin/parc/flotte/parc',
                        parentId: 12
                    },
                    {
                        id: 13,
                        label: 'Véhicules',
                        link: '/admin/parc/flotte/vehicule',
                        parentId: 12
                    },
                    {
                        id: 13,
                        label: 'Contrôles',
                        link: '/admin/parc/flotte/controle',
                        parentId: 12
                    }
                ]
            },
            {
                id: 12,
                label: 'Assignations',
                link: '/',
                parentId: 11
            },
            {
                id: 12,
                label: 'Administrations',
                subItems: [
                    {
                        id: 14,
                        label: 'Chauffeurs',
                        link: '/admin/parc/administration/chauffeurs',
                        parentId: 12
                    },
                    {
                        id: 14,
                        label: 'Assurances',
                        link: '/admin/parc/administration/assurances',
                        parentId: 12
                    },
                    {
                        id: 14,
                        label: 'Vidanges',
                        link: '/admin/parc/administration/vidanges',
                        parentId: 12
                    },
                    {
                        id: 14,
                        label: 'Visites',
                        link: '/admin/parc/administration/visites',
                        parentId: 12
                    },
                    {
                        id: 13,
                        label: 'Stationnements',
                        link: '/admin/parc/administration/stationnements',
                        parentId: 12
                    },
                    {
                        id: 13,
                        label: 'Patentes',
                        link: '/admin/parc/administration/patentes',
                        parentId: 12
                    },
                    {
                        id: 13,
                        label: 'Contraventions',
                        link: '/admin/parc/administration/contraventions',
                        parentId: 12
                    }
                ]
            },



            {
                id: 12,
                label: 'Consommations',
                link: '/',
                parentId: 11
            },
            {
                id: 12,
                label: 'Maintenances',
                link: '/',
                parentId: 11
            }
            ,
            {
                id: 12,
                label: 'Paramètre',
                link: '/admin/parc/parametre',
                parentId: 11
            }
        ]
    },

    //FINANCE
    // {
    //     id: 13,
    //     label: 'Finance',
    //     icon: 'ti ti-coins',
    //     subItems: [
    //         {
    //             id: 14,
    //             label: 'Tableau de bord',
    //             link: '/',
    //             parentId: 13
    //         },
    //         {
    //             id: 14,
    //             label: 'Trésorerie',
    //             link: '/',
    //             parentId: 13
    //         },
    //         {
    //             id: 14,
    //             label: 'Facture et Paiement',
    //             link: '/',
    //             parentId: 13
    //         }
    //     ]
    // },

    //BUDGET
    // {
    //     id: 15,
    //     label: 'Budget',
    //     icon: 'ti ti-moneybag',
    //     subItems: [
    //         {
    //             id: 16,
    //             label: 'Tableau de bord',
    //             link: '/',
    //             parentId: 15
    //         },
    //         {
    //             id: 16,
    //             label: 'Élaboration budget',
    //             link: '/',
    //             parentId: 15
    //         },
    //         {
    //             id: 16,
    //             label: 'Exercices budgétaires',
    //             link: '/',
    //             parentId: 15
    //         },
    //         {
    //             id: 16,
    //             label: 'Lignes budgétaires',
    //             link: '/',
    //             parentId: 15
    //         }
    //     ]
    // },

    //SAPMOD
    // {
    //     id: 17,
    //     label: 'Sap MOD',
    //     icon: 'ti ti-users-group',
    //     subItems: [
    //         {
    //             id: 18,
    //             label: 'Tableau de bord',
    //             link: '/',
    //             parentId: 17
    //         },
    //         {
    //             id: 18,
    //             label: 'Liste MOD',
    //             link: '/',
    //             parentId: 17
    //         },
    //         {
    //             id: 18,
    //             label: 'Paramètre',
    //             link: '/',
    //             parentId: 17
    //         }
    //     ]
    // },

    //PROJET
    // {
    //     id: 19,
    //     label: 'Projets',
    //     icon: 'ti ti-road',
    //     subItems: [
    //         {
    //             id: 20,
    //             label: 'Programmes',
    //             link: '/admin/projet/programmes',
    //             parentId: 19
    //         },
    //         {
    //             id: 20,
    //             label: 'PND',
    //             link: '/admin/projet/pnds',
    //             parentId: 19
    //         },
    //         {
    //             id: 20,
    //             label: 'Groupe de projets',
    //             link: '/admin/projet/groupes',
    //             parentId: 19
    //         },
    //         {
    //             id: 20,
    //             label: 'Projets',
    //             link: '/admin/projet/projets',
    //             parentId: 19
    //         },
    //         {
    //             id: 20,
    //             label: 'Bordereau',
    //             link: '/admin/projets/bordereaux',
    //             parentId: 19
    //         }
    //     ]
    // },

    //SUIVI ET EVALUATION
    // {
    //     id: 21,
    //     label: 'Suivi et évaluation',
    //     icon: 'ti ti-graph',
    //     subItems: [
    //         {
    //             id: 22,
    //             label: 'État',
    //             link: '/',
    //             parentId: 21
    //         },
    //         {
    //             id: 22,
    //             label: 'Fiche hebdomadaire',
    //             link: '/',
    //             parentId: 21
    //         },
    //         {
    //             id: 22,
    //             label: 'Impact social',
    //             link: '/',
    //             parentId: 21
    //         },
    //         {
    //             id: 22,
    //             label: 'Suivi des performance',
    //             link: '/',
    //             parentId: 21
    //         }
    //     ]
    // },

    //MARCHES  ET CONTRATS
    // {
    //     id: 23,
    //     label: 'Marchés et contrats',
    //     icon: 'ti ti-building-store',
    //     subItems: [
    //         {
    //             id: 24,
    //             label: 'Tableau de bord',
    //             link: '/',
    //             parentId: 23
    //         },
    //         {
    //             id: 24,
    //             label: 'Appels d\'offres',
    //             link: '/',
    //             parentId: 23
    //         },
    //         {
    //             id: 24,
    //             label: 'Tiers MOD',
    //             link: '/',
    //             parentId: 23
    //         },
    //         {
    //             id: 24,
    //             label: 'Paramètre DMC',
    //             link: '/',
    //             parentId: 23
    //         }
    //     ]
    // },

    //PARAMETRE
    {
        id: 4,
        label: 'Paramètres',
        icon: 'ti ti-settings',
        link: '/admin/settings',
    },

    //MOYEN GENERAUX 
    // {
    //     id: 27,
    //     label: 'Moyens géneraux',
    //     icon: 'ti ti-notes',
    //     subItems: [
    //         {
    //             id: 28,
    //             label: 'Tableau de bord',
    //             link: '/',
    //             parentId: 27
    //         },
    //         {
    //             id: 28,
    //             label: 'Tiers',
    //             link: '/',
    //             parentId: 27
    //         },
    //         {
    //             id: 28,
    //             label: 'Ressources',
    //             link: '/',
    //             parentId: 27
    //         },
    //         {
    //             id: 28,
    //             label: 'Gestion des demandes',
    //             link: '/',
    //             parentId: 27
    //         },
    //         {
    //             id: 28,
    //             label: 'Gestion des stocks',
    //             link: '/',
    //             parentId: 27
    //         },
    //         {
    //             id: 28,
    //             label: 'Paramètre tiers',
    //             link: '/',
    //             parentId: 27
    //         },
    //         {
    //             id: 28,
    //             label: 'Paramètre ressources',
    //             link: '/',
    //             parentId: 27
    //         },
    //         {
    //             id: 28,
    //             label: 'Paramètre engagement',
    //             link: '/',
    //             parentId: 27
    //         }
    //     ]
    // },

    // GESTION DES PLAINTES 
    // {
    //     id: 29,
    //     label: 'Gestion des plaintes',
    //     icon: 'ti ti-file-alert',
    //     subItems: [
    //         {
    //             id: 30,
    //             label: 'Tableau de bord',
    //             link: '/admin/',
    //             parentId: 29
    //         },
    //         {
    //             id: 30,
    //             label: 'Plaintes',
    //             link: '/admin/',
    //             parentId: 29
    //         },
    //         {
    //             id: 30,
    //             label: 'Plaignants',
    //             link: '/admin/plainte/plaignants',
    //             parentId: 29
    //         },
    //         {
    //             id: 30,
    //             label: 'Paramètre',
    //             link: '/admin/plainte/settings',
    //             parentId: 29
    //         }
    //     ]
    // },

    //COURRIER 
    // {
    //     id: 31,
    //     label: 'Courrier',
    //     icon: 'ti ti-mail-opened',
    //     link: 'courrier/courrier',
    // },

    // SECURITY
    {
        id: 8,
        label: 'Sécurité',
        isTitle: true
    },
    {
        id: 2,
        label: 'Sécurité',
        icon: 'ri-shield-keyhole-line',
        subItems: [
            {
                id: 3,
                label: 'Utilisateurs',
                link: '/admin/security/users',
                parentId: 2
            },
            {
                id: 3,
                label: 'Permissions',
                link: '/admin/security/permissions',
                parentId: 2
            },
            {
                id: 3,
                label: 'Historiques',
                link: '/admin/security/histories',
                parentId: 2
            },
            {
                id: 3,
                label: 'Utilisateurs bloqués',
                link: '/admin/security/lockeds',
                parentId: 2
            },
        ]
    }
]