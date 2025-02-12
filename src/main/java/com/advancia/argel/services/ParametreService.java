package com.advancia.argel.services;

import com.advancia.argel.entities.Parametre;

import java.util.List;

public interface ParametreService {
    Parametre getParametreByCode(String code);
    List<Parametre> getAllParametres();
}
