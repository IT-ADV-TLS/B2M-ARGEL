package com.advancia.argel.dtos;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class LigneCommandeDto {

    private Long id;
//    private CommandeDto easycode;
    private String ref;
    private double prixU;
    private double discount;
    private Integer quantite;
    private LocalDateTime dateCde;
    private LocalDateTime dateLivraison;
    private String secteur;
    private String tournee;
    private String livreur;
    private String libelle;
    private String categorie;
}
