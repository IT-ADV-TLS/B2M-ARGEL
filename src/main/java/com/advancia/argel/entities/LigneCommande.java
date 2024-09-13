package com.advancia.argel.entities;

import com.fasterxml.jackson.annotation.JsonBackReference;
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

    @ManyToOne
    @JoinColumn(name = "Easycode")
    @JsonBackReference
    private Commande easycode;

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
