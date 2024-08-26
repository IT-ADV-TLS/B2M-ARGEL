package com.advancia.argel.controllers;

import com.advancia.argel.entities.Produit;
import com.advancia.argel.services.ProduitService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    @Autowired
    private ProduitService produitService;

    @RequestMapping("/all")
    public List<Produit> getAllProducts() {
        return produitService.getAllProduits();
    }
}
