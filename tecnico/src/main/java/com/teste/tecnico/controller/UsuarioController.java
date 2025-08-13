package com.teste.tecnico.controller;

import com.teste.tecnico.dto.UsuarioCriarDTO;
import com.teste.tecnico.dto.UsuarioResponseDTO;
import com.teste.tecnico.service.UsuarioService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/usuarios")
@RequiredArgsConstructor
public class UsuarioController {

    private final UsuarioService usuarioService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public UsuarioResponseDTO cadastrarUsuario(@RequestBody @Valid UsuarioCriarDTO dto){
      return   usuarioService.cadastrar(dto);
    }
}
