interface InventoryStatus {
    label: string;
    value: string;
}
export interface Product {
    ref?: string;
    libelle?: string;
    prix?: number;
    categorie?: string;
    annee?: number;
    codePeriode?: number;
    catalogue?: number;
    debut?: Date;
    fin?: Date;
    quantite?: number;
    isEditing?: boolean;
}
