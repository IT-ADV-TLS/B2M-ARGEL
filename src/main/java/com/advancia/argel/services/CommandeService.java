package com.advancia.argel.services;

import com.advancia.argel.entities.Commande;

import java.util.List;

public interface CommandeService {

    Commande saveCommande(Commande commande);
    List<Commande> getAllCommandes();
    Integer generateNewEasycode();
   List<Commande> getCommandesByAgent(String agent);
}
