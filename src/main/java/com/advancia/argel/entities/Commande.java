package com.advancia.argel.entities;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Data
@Entity
@Table(name = "Argel")
public class Commande {

    @Id
    @Column(name = "easycode", nullable = false)
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID easycode;

    @Column(name = "Civilite", length = 8)
    private String civilite;

    @Column(name = "Nom", length = 50)
    private String nom;

    @Column(name = "Prenom", length = 30)
    private String prenom;

    @Column(name = "Adresse", length = 200)
    private String adresse;

    @Column(name = "Ville", length = 50)
    private String ville;

    @Column(name = "PCode", length = 5)
    private String pcode;

    @Column(name = "Detail_Adr", length = 200)
    private String detailAdr;

    @Column(name = "MT_Cde")
    private double mtCde;

    @Column(name = "Commentaire_BL", length = 150)
    private String commentaireBl;

    @Column(name = "Reglement", length = 15)
    private String reglement;

    @Column(name = "NB_Famille")
    private Integer nbFamille;

    @Column(name = "Cuisine", length = 150)
    private String cuisine;

    @Column(name = "Etat", length = 30)
    private String etat;

    @Column(name = "Commentaire", length = 500)
    private String commentaire;

    @Column(name = "Date_appel")
    private LocalDateTime dateAppel;

    @Column(name = "Tournee", length = 3)
    private String tournee;

    @Column(name = "Secteur", length = 5)
    private String secteur;

    @Column(name = "Commentaire_qual", length = 500)
    private String commentaireQual;

    @Column(name = "Motif", length = 50)
    private String motif;

    @Column(name = "contrainte_H", length = 100)
    private String contrainteH;

    @Column(name = "Validation_H_Liv", length = 10)
    private String validationHLiv;

    @Column(name = "CP", length = 100)
    private String cp;

    @Column(name = "Telephone", length = 20)
    private String telephone;

    @Column(name = "Agent", length = 30)
    private String agent;

    @Column(name = "Date_Cde")
    private LocalDateTime dateCde;

    @Column(name = "code_cliargel", length = 20)
    private String codeCliargel;

    @Column(name = "Fichier", length = 20)
    private String fichier;

    @OneToMany(mappedBy = "commande", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<LigneCommande> ligneCommandes;

    @Column(name = "Email", length = 50)
    private String email;

    @Column(name = "code_iris")
    private String codeIris;

    @Column(name = "context_id")
    private String contextId;

    @Column(name = "easycode_old")
    private Integer easycodeOld;
}
