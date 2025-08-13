package com.teste.tecnico.controller;

import com.teste.tecnico.dto.SkillCreateDTO;
import com.teste.tecnico.dto.SkillResponseDTO;
import com.teste.tecnico.service.SkillService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/skills")
@RequiredArgsConstructor
public class SkillController {
    private final SkillService service;


    @GetMapping
    public ResponseEntity<List<SkillResponseDTO>> listar(){
        return ResponseEntity.ok(service.listarTodas());
    }

}
