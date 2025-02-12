package com.advancia.argel.services.impl;

import com.advancia.argel.entities.Parametre;
import com.advancia.argel.repositories.ParametreRepository;
import com.advancia.argel.services.ParametreService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ParametreServiceImpl implements ParametreService {

    @Autowired
    private ParametreRepository parametreRepository;

    @Override
    public Parametre getParametreByCode(String code) {
        return parametreRepository.findByCode(code);
    }

    @Override
    public List<Parametre> getAllParametres() {
        return parametreRepository.findAll();
    }
}
