package com.teste.tecnico.service;

import com.teste.tecnico.dto.LoginResponseDTO;
import com.teste.tecnico.dto.LoginResquestDTO;
import com.teste.tecnico.dto.UsuarioResponseDTO;
import com.teste.tecnico.entity.Usuario;
import com.teste.tecnico.repository.UsuarioRepository;
import com.teste.tecnico.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final UsuarioRepository usuarioRepository;
    private final JwtUtil jwtUtil;
    private final BCryptPasswordEncoder passwordEncoder;

    public LoginResponseDTO login(LoginResquestDTO dto){
        Usuario usuario= usuarioRepository.findByEmail(dto.getEmail()).orElseThrow(()-> new RuntimeException("E-mail não encontrado"));

        if(!passwordEncoder.matches(dto.getSenha(),usuario.getSenha())){
            throw new RuntimeException("Senha inválida");
        }

        String token = jwtUtil.gerarToken(usuario);

        return new LoginResponseDTO(token, new UsuarioResponseDTO(usuario.getId(), usuario.getEmail()));
    }
}
