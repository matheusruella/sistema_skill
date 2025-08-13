package com.teste.tecnico.controller;

import com.teste.tecnico.dto.UsuarioSkillCreateDTO;
import com.teste.tecnico.dto.UsuarioSkillResponseDTO;
import com.teste.tecnico.dto.UsuarioSkillUpdateDTO;
import com.teste.tecnico.service.UsuarioSkillService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/usuario-skills")
@RequiredArgsConstructor
public class UsuarioSkillController {

    private final UsuarioSkillService service;

    @GetMapping
    public List<UsuarioSkillResponseDTO>listar(){
        return service.listaDoUsuarioLogado();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public void adicionar(@RequestBody @Valid UsuarioSkillCreateDTO dto){
        service.adicionar(dto);
    }

    @PutMapping("/{id}")
    public void atualizar (@PathVariable Long id, @RequestBody @Valid UsuarioSkillUpdateDTO dto){
        service.atualizer(id, dto);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deletar(@PathVariable Long id){
        service.remover(id);
    }
}
