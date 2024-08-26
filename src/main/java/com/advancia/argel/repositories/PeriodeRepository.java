package com.advancia.argel.repositories;

import com.advancia.argel.entities.Periode;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface PeriodeRepository extends JpaRepository<Periode, Integer> {

    List<Periode> findAllByDebutLessThanEqualAndFinGreaterThanEqual(LocalDateTime debut, LocalDateTime fin);
}
