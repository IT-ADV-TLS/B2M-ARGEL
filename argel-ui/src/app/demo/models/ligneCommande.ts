import {Commande} from "./commande";

export interface LigneCommande {
    id?: number;
    ref?: string;
    quantite?: number;
    prixU?: number;
    discount?: number;
    dateCde?: Date;
    dateLivraison?: Date;
    secteur?: string;
    tournee?: string;
    livreur?: string;
    libelle?: string;
    categorie?: string;
}
