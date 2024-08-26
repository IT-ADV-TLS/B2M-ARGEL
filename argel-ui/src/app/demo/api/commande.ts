import {Product} from "./product";

export interface Commande {
    easycode?: number;
    codeCliargel?: string;
    civilite?: string;
    nom?: string;
    prenom?: string;
    adresse?: string;
    detailAdr?: string;
    ville?: string;
    pCode?: string;
    mtCde?: number;
    commentaireBl?: string;
    reglement?: string;
    nbFamille?: number;
    cuisine?: string;
    etat?: string;
    commentaire?: string;
    dateAppel?: Date;
    secteur?: string;
    tournee?: string;
    commentaireQual?: string;
    motif?: string;
    contrainteH?: string;
    validationHLiv?: string;
    cp?: string;
    telephone?: string;
    dateCde?: Date;
    agent?: string;
    fichier?: string;
    produits?: Product[];
}
