package com.advancia.argel.repositories;

import com.advancia.argel.entities.Parametre;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ParametreRepository extends JpaRepository<Parametre, Long> {
    Parametre findByCode(String code);
}
