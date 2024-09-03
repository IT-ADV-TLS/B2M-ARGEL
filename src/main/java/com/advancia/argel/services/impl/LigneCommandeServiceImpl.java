package com.advancia.argel.services.impl;

import com.advancia.argel.dtos.LigneCommandeDto;
import com.advancia.argel.entities.Produit;
import com.advancia.argel.repositories.ProduitRepository;
import com.advancia.argel.services.LigneCommandeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class LigneCommandeServiceImpl implements LigneCommandeService {

    @Autowired
    private ProduitRepository produitRepository;

    @Override
    public LigneCommandeDto setLibelleAndCategorie(LigneCommandeDto ligneCommandeDto) {
        Optional<Produit> produit = produitRepository.findById(ligneCommandeDto.getRef());
        if(produit.isPresent()) {
            ligneCommandeDto.setLibelle(produit.get().getLibelle());
            ligneCommandeDto.setCategorie(produit.get().getCategorie());
        }
        return ligneCommandeDto;
    }
}
