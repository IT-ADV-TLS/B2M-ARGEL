package com.advancia.argel.controllers;

import com.advancia.argel.entities.Produit;
import com.advancia.argel.services.ProduitService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    @Autowired
    private ProduitService produitService;

    @PostMapping("/all")
    public List<Produit> getAllProducts(@RequestBody LocalDateTime dateLivraison) {
        return produitService.getAllProduits(dateLivraison);
    }

    @PostMapping("/allP")
    public List<Produit> getAllProducts() {
        return produitService.getAll();
    }
}
