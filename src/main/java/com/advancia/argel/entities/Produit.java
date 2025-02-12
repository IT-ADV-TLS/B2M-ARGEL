package com.advancia.argel.entities;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "Argel_Produits")
public class Produit {

    @Column(name = "categorie", length = 150)
    private String categorie;

    @Id
    @Column(name = "Ref", length = 5, nullable = false)
    private String ref;

    @Column(name = "Libelle", length = 150)
    private String libelle;

    @Column(name = "Prix")
    private double prix;

    @Column(name = "Debut")
    @Temporal(TemporalType.TIMESTAMP)
    private LocalDateTime debut;

    @Column(name = "Fin")
    @Temporal(TemporalType.TIMESTAMP)
    private LocalDateTime fin;

    @Column(name = "catalogue")
    private Integer catalogue;

    @Column(name = "Code_Periode", nullable = false, length = 5)
    private String codePeriode;

    @Column(name = "Annee", nullable = false)
    private Integer annee;
}
