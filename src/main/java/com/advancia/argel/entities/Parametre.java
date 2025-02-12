package com.advancia.argel.entities;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "Argel_Parametres")
@Data
public class Parametre {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "id", nullable = false)
    private Long id;

    private String code;
    private String libelle;
    private String valeur;

}
