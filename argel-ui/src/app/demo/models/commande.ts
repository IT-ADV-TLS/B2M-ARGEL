import {Product} from "./product";
import {LigneCommande} from "./ligneCommande";

export interface Commande {
    easycode?: string;
    codeCliargel?: string;
    civilite?: string;
    nom?: string;
    prenom?: string;
    email?: string;
    adresse?: string;
    detailAdr?: string;
    ville?: string;
    pcode?: string;
    codeIris?: string;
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
    ligneCommandes?: LigneCommande[];
    contextId?: string;
}
