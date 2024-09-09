package com.advancia.argel.repositories;

import com.advancia.argel.entities.Commande;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface CommandeRepository extends JpaRepository<Commande, Integer> {

    @Query("SELECT MAX(c.easycode) FROM Commande c")
    Integer findLastEasycode();
    List<Commande> findByAgent(String agent);
}
