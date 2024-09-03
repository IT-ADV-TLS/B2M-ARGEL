package com.advancia.argel.controllers;

import com.advancia.argel.dtos.CommandeDto;
import com.advancia.argel.entities.Commande;
import com.advancia.argel.services.CommandeService;
import com.advancia.argel.services.LigneCommandeService;
import org.apache.catalina.mapper.Mapper;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/commandes")
public class CommandeController {

    @Autowired
    private CommandeService commandeService;

    @Autowired
    private LigneCommandeService ligneCommandeService;

    @Autowired
    private ModelMapper modelMapper;

    @PostMapping("/save")
    public CommandeDto addCommande(@RequestBody CommandeDto commandeDto) {
        Commande commande = new Commande();
        modelMapper.map(commandeDto, commande);
        commande = commandeService.saveCommande(commande);
        modelMapper.map(commande, commandeDto);
        (commandeDto.getLigneCommandes()).forEach(ligneCommandeDto -> ligneCommandeService.setLibelleAndCategorie(ligneCommandeDto));
        return commandeDto;
    }
}
