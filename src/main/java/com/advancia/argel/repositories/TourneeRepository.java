package com.advancia.argel.repositories;

import com.advancia.argel.entities.Tournee;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface TourneeRepository extends JpaRepository<Tournee, LocalDateTime> {

    List<Tournee> findAllByDateLivraisonAfter(LocalDateTime dateLivraison);
}
