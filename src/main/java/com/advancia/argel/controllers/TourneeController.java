package com.advancia.argel.controllers;

import com.advancia.argel.entities.Tournee;
import com.advancia.argel.services.TourneeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/tournees")
public class TourneeController {

    @Autowired
    private TourneeService tourneeService;

    @GetMapping("/valid")
    public List<Tournee> getAllValidTournees() {
        return tourneeService.getAllValidTournees();
    }

}
