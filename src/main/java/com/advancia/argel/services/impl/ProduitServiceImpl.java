package com.advancia.argel.services.impl;

import com.advancia.argel.entities.Periode;
import com.advancia.argel.entities.Produit;
import com.advancia.argel.entities.Tournee;
import com.advancia.argel.repositories.PeriodeRepository;
import com.advancia.argel.repositories.ProduitRepository;
import com.advancia.argel.repositories.TourneeRepository;
import com.advancia.argel.services.ProduitService;
import com.fasterxml.jackson.databind.util.ArrayBuilders;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class ProduitServiceImpl implements ProduitService {

    @Autowired
    private ProduitRepository produitRepository;

    @Autowired
    private TourneeRepository tourneeRepository;

    @Autowired
    private PeriodeRepository periodeRepository;

    @Override
    public List<Produit> getAllProduits(LocalDateTime dateLivraison) {
        List<Periode> periodes = periodeRepository.findAllByDebutLessThanEqualAndFinGreaterThanEqual(dateLivraison, dateLivraison);
        List<Produit> produits = new ArrayList<>();
        for (Periode periode : periodes) {
            produits.addAll(produitRepository.findAllByCodePeriode(periode.getCodePeriode()));
        }
        return produits;
//        return produitRepository.findAll();
    }

    @Override
    public List<Produit> getAll() {
        return produitRepository.findAll();
    }


}
