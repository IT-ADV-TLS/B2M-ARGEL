package com.advancia.argel.repositories;

import com.advancia.argel.entities.Commande;
import com.advancia.argel.entities.LigneCommande;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface LigneCommandeRepository extends JpaRepository<LigneCommande, Long> {
    List<LigneCommande> findAllByCommande(Commande commande);
    void deleteAllByCommande(Commande commande);
}
