package com.advancia.argel.dtos;

import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Data
public class CommandeDto {

    private UUID easycode;
    private String civilite;
    private String nom;
    private String prenom;
    private String adresse;
    private String ville;
    private String pcode;
    private String detailAdr;
    private double mtCde;
    private String commentaireBl;
    private String reglement;
    private Integer nbFamille;
    private String cuisine;
    private String etat;
    private String commentaire;
    private LocalDateTime dateAppel;
    private String tournee;
    private String secteur;
    private String commentaireQual;
    private String motif;
    private String contrainteH;
    private String validationHLiv;
    private String cp;
    private String telephone;
    private String agent;
    private LocalDateTime dateCde;
    private String codeCliargel;
    private String fichier;
    private List<LigneCommandeDto> ligneCommandes;
    private String Email;
    private String codeIris;
    private String contextId;
    private Integer easycodeOld;
}
