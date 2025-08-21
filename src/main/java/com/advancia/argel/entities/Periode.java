package com.advancia.argel.entities;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "Argel_Periode")
public class Periode {

    @Id
    @Column(name = "Code_periode", length = 5)
    private String codePeriode;

    @Column(name = "Annee")
    private Integer annee;

    @Column(name = "Debut")
    private LocalDateTime debut;

    @Column(name = "Fin")
    private LocalDateTime fin;
}
