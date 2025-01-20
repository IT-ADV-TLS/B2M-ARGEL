package com.advancia.argel.repositories;

import com.advancia.argel.entities.Produit;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface ProduitRepository extends JpaRepository<Produit, String> {

    List<Produit> findAllByDebutLessThanEqualAndFinGreaterThanEqual(LocalDateTime debut, LocalDateTime fin);

    List<Produit> findAllByCodePeriodeAndAnnee(Integer codePeriode, Integer annee);
}
