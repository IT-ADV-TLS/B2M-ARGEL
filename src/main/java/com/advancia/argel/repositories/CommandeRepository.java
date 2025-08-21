package com.advancia.argel.repositories;

import com.advancia.argel.entities.Commande;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;
import java.util.UUID;

public interface CommandeRepository extends JpaRepository<Commande, UUID> {

    @Query("SELECT MAX(c.easycode) FROM Commande c")
    Integer findLastEasycode();
    List<Commande> findByAgent(String agent);

}
