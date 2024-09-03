package com.advancia.argel.services.impl;

import com.advancia.argel.entities.Commande;
import com.advancia.argel.repositories.CommandeRepository;
import com.advancia.argel.services.CommandeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class CommandeServiceImpl implements CommandeService {

    @Autowired
    private CommandeRepository argelRe;

    @Override
    public Commande saveCommande(Commande commande) {
        for(int i = 0; i < commande.getLigneCommandes().size(); i++) {
            commande.getLigneCommandes().get(i).setEasycode(commande);
        }
        return argelRe.save(commande);
    }
}
