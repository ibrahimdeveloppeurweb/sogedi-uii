export interface Facture {
    uuid?: string,
    id?: number,
    code?: string,
    libelle?: string
    etat?: string,
    date?: string,
    type?: string,
    paye?: number
    restant?: number
    montant?: number
    createdAt?: string,
    updatedAt?: string,
    create?: string,
    update?: string,
    designation?: string,
    commande?: any,
    reception?: any,
    tiers?: any,
    folder?: any,
    prix?: number,
    qte?: Number,
    tva?: number ,
    remise?: number ,
    total?: number
    options?: any
}
