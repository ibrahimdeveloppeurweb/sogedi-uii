
export interface Engagement {
    id?: any;
    uuid?: any;
    code?: string;
    libelle?: string;
    priorite?: string;
    description?: string;
    date?: string;           // Date d'engagement (format ISO en JSON)
    dateLivraison?: string;  // Nouvelle colonne
    options?: any[];         // OneToMany OptionEngagementM
    tiers?: any[];           // ManyToMany Tiers (fournisseurs sélectionnés)
    createdAt?: string;
    updatedAt?: string;
    etatCourant: any;
}
