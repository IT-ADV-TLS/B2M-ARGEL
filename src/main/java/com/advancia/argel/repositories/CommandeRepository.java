package com.advancia.argel.repositories;

import com.advancia.argel.entities.Commande;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface CommandeRepository extends JpaRepository<Commande, Integer> {

    @Query("SELECT MAX(c.easycode) FROM Commande c")
    Integer findLastEasycode();
    List<Commande> findByAgent(String agent);
    Optional<Commande> findByEasycode(@Param("easycode") Long easycode);


}
