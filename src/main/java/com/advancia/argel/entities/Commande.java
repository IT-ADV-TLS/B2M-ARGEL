package com.advancia.argel.entities;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "Argel_Commandes")
public class Commande {

    @Id
    @Column(name = "Easycode")
    private Integer easycode;

    @Column(name = "Ref", nullable = false, length = 10)
    private String ref;

    @Column(name = "PrixU")
    private double prixU;

    @Column(name = "Quantite")
    private Integer quantite;

    @Column(name = "DateCde", nullable = false)
    private LocalDateTime dateCde;

    @Column(name = "DateLivraison")
    private LocalDateTime dateLivraison;

    @Column(name = "Secteur", length = 10)
    private String secteur;

    @Column(name = "Tournee", length = 10)
    private String tournee;

    @Column(name = "Liveur", length = 10)
    private String liveur;
}
