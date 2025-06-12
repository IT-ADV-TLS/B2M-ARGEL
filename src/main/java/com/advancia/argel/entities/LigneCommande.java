package com.advancia.argel.entities;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "Argel_Commandes")
public class LigneCommande {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "ID", nullable = false)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Easycode")
    private Commande commande;

    @Column(name = "Ref", nullable = false, length = 10)
    private String ref;

    @Column(name = "Libelle", length = 150)
    private String libelle;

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

    @Column(name = "Livreur", length = 10)
    private String livreur;

    @Column(name = "Remise")
    private double discount;

    @Column(name = "Easycode_old")
    private Integer easycodeOld;
}
