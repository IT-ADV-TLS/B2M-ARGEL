package com.advancia.argel.services;

import com.advancia.argel.entities.Produit;

import java.time.LocalDateTime;
import java.util.List;

public interface ProduitService {

    List<Produit> getAllProduits(LocalDateTime dateLivraison);
    List<Produit> getAll();
}
