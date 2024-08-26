package com.advancia.argel.services.impl;

import com.advancia.argel.entities.Tournee;
import com.advancia.argel.repositories.TourneeRepository;
import com.advancia.argel.services.TourneeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class TourneeServiceImpl implements TourneeService {

    @Autowired
    private TourneeRepository tourneeRepository;

    @Override
    public List<Tournee> getAllValidTournees() {
        return tourneeRepository.findAllByDateLivraisonAfter(LocalDateTime.now());
    }
}
