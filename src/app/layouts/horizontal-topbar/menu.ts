import { MenuItem } from "./menu.model";

export const MENU: MenuItem[] = [
    {
        id: 1,
        label: 'Menu',
        isTitle: true
    },
    {
        id: 2,
        label: 'Tableau de bord',
        icon: 'ti ti-brand-google-home',
        subItems: [
            {
                id: 3,
                label: 'Général',
                link: '/',
                parentId: 2
            }
        ]
    },

    // Security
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
                link: '/security/users',
                parentId: 2
            },
            {
                id: 3,
                label: 'Permissions',
                link: '/security/permissions',
                parentId: 2
            },
            {
                id: 3,
                label: 'Historiques',
                link: '/security/historiques',
                parentId: 2
            },
            {
                id: 3,
                label: 'Utilisateurs bloqués',
                link: '/security/bloques',
                parentId: 2
            },
        ]
    }
]