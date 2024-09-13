package com.advancia.argel.controllers;

import com.advancia.argel.dtos.CommandeDto;
import com.advancia.argel.dtos.UserDto;
import com.advancia.argel.entities.Commande;
import com.advancia.argel.repositories.CommandeRepository;
import com.advancia.argel.services.CommandeService;
import com.advancia.argel.services.LigneCommandeService;
import org.apache.catalina.mapper.Mapper;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/commandes")
public class CommandeController {

    @Autowired
    private CommandeService commandeService;

    @Autowired
    private LigneCommandeService ligneCommandeService;

    @Autowired
    private ModelMapper modelMapper;

    @Autowired
    private CommandeRepository commandeRepository;

    @PostMapping("/save")
    public CommandeDto addCommande(@RequestBody CommandeDto commandeDto) {
        Commande commande = new Commande();
        modelMapper.map(commandeDto, commande);
        commande = commandeService.saveCommande(commande);
        modelMapper.map(commande, commandeDto);
//        (commandeDto.getLigneCommandes()).forEach(ligneCommandeDto -> ligneCommandeService.setLibelleAndCategorie(ligneCommandeDto));
        return commandeDto;
    }

    @GetMapping("/all")
    public List<CommandeDto> getAllCommandes() {
        List<Commande> commandes = commandeService.getAllCommandes();
        return commandes.stream()
                .map(commande -> modelMapper.map(commande, CommandeDto.class))
                .collect(Collectors.toList());
    }

    @GetMapping("/agent")
    public List<CommandeDto> getCommandesByAgent(@RequestParam String agent) {
        List<Commande> commandes = commandeService.getCommandesByAgent(agent); // Filtrer par agent dans le service
        return commandes.stream()
                .map(commande -> modelMapper.map(commande, CommandeDto.class))
                .collect(Collectors.toList());
    }


    @GetMapping("/easycode")
    public Integer getEasycode() {
        return commandeService.generateNewEasycode();
    }


    @GetMapping("/by-easycode/{easycode}")
    public ResponseEntity<Commande> getCommandeByEasycode(@PathVariable Long easycode) {
        Optional<Commande> commande = commandeRepository.findByEasycode(easycode);
        return commande.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }





}
