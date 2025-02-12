package com.advancia.argel.controllers;

import com.advancia.argel.dtos.ParametreDto;
import com.advancia.argel.entities.Parametre;
import com.advancia.argel.services.ParametreService;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/parametres")
public class ParametreController {

    @Autowired
    private ParametreService parametreService;

    @Autowired
    private ModelMapper modelMapper;

    @GetMapping(value = "/{code}", produces = "application/json")
    public ParametreDto getParametreByCode(@PathVariable(name = "code") String code) {
        return modelMapper.map(parametreService.getParametreByCode(code), ParametreDto.class);
    }

    @GetMapping(value = "/all", produces = "application/json")
    public ParametreDto[] getAllParametres() {
        return modelMapper.map(parametreService.getAllParametres(), ParametreDto[].class);
    }
}
