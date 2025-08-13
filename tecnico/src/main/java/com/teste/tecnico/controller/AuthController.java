package com.teste.tecnico.controller;

import com.teste.tecnico.dto.LoginResponseDTO;
import com.teste.tecnico.dto.LoginResquestDTO;
import com.teste.tecnico.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {
    private final AuthService authService;

    @PostMapping("/login")
    public LoginResponseDTO login(@RequestBody @Valid LoginResquestDTO dto){
        return authService.login(dto);
    }
}
