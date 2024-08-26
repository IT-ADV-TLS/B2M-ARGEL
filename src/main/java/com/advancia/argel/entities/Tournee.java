package com.advancia.argel.entities;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "Argel_Tournees")
public class Tournee {

    @Id
    @Column(name = "DateLivraison", nullable = false)
    private LocalDateTime dateLivraison;

    @Column(name = "Secteur", nullable = false, length = 10)
    private String secteur;

    @Column(name = "Lib_secteur", length = 50)
    private String libSecteur;

    @Column(name = "Tournee", nullable = false, length = 10)
    private String tournee;

    @Column(name = "Lib_tournee", length = 50)
    private String libTournee;

    @Column(name = "LieuxProspection", length = 500)
    private String lieuxProspection;

    @Column(name = "Contraintes", length = 100)
    private String contraintes;

    @Column(name = "Centre", nullable = false, length = 50)
    private String centre;

    @Column(name = "Livreur", nullable = false, length = 5)
    private String livreur;

    @Column(name = "Lib_Livreur", length = 150)
    private String libLivreur;

    @Column(name = "Lieu_Livraison", length = 150)
    private String lieuLivraison;

    @Column(name = "DateButoir", nullable = false)
    private LocalDateTime dateButoir;

    @Column(name = "nb_commande")
    private Integer nbCommande;

    @Column(name = "x", length = 10)
    private String x;

    @Column(name = "Prochaine_Livr")
    private LocalDateTime prochaineLivr;

}
