interface InventoryStatus {
    label: string;
    value: string;
}
export interface Product {
    ref?: string;
    libelle?: string;
    prix?: number;
    discount?: number;
    categorie?: string;
    annee?: number;
    codePeriode?: string;
    catalogue?: number;
    debut?: Date;
    fin?: Date;
    quantite?: number;
    isEditing?: boolean;
}
