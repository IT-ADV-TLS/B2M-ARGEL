package com.advancia.argel.services.impl;

import com.advancia.argel.entities.Commande;
import com.advancia.argel.entities.LigneCommande;
import com.advancia.argel.repositories.CommandeRepository;
import com.advancia.argel.repositories.LigneCommandeRepository;
import com.advancia.argel.services.CommandeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CommandeServiceImpl implements CommandeService {

    @Autowired
    private CommandeRepository argelRe;

    @Autowired
    private LigneCommandeRepository ligneCommandeRepository;

    @Override
    public Commande saveCommande(Commande commande) {
//        check Lignes Commandes
        if(commande.getEasycode()!= null) {
            ligneCommandeRepository.findAllByCommande(commande).forEach(ligneCommande -> ligneCommandeRepository.delete(ligneCommande));
            for (int i = 0; i < commande.getLigneCommandes().size(); i++) {
                commande.getLigneCommandes().get(i).setCommande(commande);
            }
        } else {
            List<LigneCommande> ligneCommandes = commande.getLigneCommandes();
            commande.setLigneCommandes(null);
            commande = argelRe.save(commande);
            if (ligneCommandes != null) {
                for (LigneCommande ligneCommande : ligneCommandes) {
                    ligneCommande.setCommande(commande);
                    ligneCommandeRepository.save(ligneCommande);
                };
                commande.setLigneCommandes(ligneCommandes);
            }
        }
        return argelRe.save(commande);
    }

    @Override
    public List<Commande> getAllCommandes() {
        // Récupération de toutes les commandes
        return argelRe.findAll();
    }

    @Override
    public Integer generateNewEasycode() {
        // Récupération du dernier easycode
        Integer lastEasycode = argelRe.findLastEasycode();
        // Génération du nouveau easycode
        return lastEasycode == null ? 99000000 : lastEasycode < 99000000 ? 99000000 : lastEasycode + 1;
    }

    public List<Commande> getCommandesByAgent(String agent) {
        return argelRe.findByAgent(agent); // Utilisez une requête JPA pour filtrer par agent
    }
}
