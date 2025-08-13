package com.teste.tecnico.service;

import com.teste.tecnico.dto.UsuarioCriarDTO;
import com.teste.tecnico.dto.UsuarioResponseDTO;
import com.teste.tecnico.entity.Usuario;
import com.teste.tecnico.repository.UsuarioRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.beans.Transient;

@Service
@RequiredArgsConstructor
public class UsuarioService {

    private final UsuarioRepository usuarioRepository;
    private final BCryptPasswordEncoder bCryptPasswordEncoder;

    @Transactional
    public UsuarioResponseDTO cadastrar(UsuarioCriarDTO dto){
        if (usuarioRepository.existsByEmail(dto.getEmail())){
            throw new RuntimeException("E-mail já está cadastrado");
        }
        Usuario novoUsuario = new Usuario();
        novoUsuario.setEmail(dto.getEmail());
        novoUsuario.setSenha(bCryptPasswordEncoder.encode(dto.getSenha()));

        Usuario salvo = usuarioRepository.save(novoUsuario);

        return new UsuarioResponseDTO(salvo.getId(),salvo.getEmail());
    }
}
