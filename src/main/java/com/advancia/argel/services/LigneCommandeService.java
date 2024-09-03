package com.advancia.argel.services;

import com.advancia.argel.dtos.LigneCommandeDto;
import com.advancia.argel.entities.Commande;

public interface LigneCommandeService {

    LigneCommandeDto setLibelleAndCategorie(LigneCommandeDto ligneCommandeDto);
}
