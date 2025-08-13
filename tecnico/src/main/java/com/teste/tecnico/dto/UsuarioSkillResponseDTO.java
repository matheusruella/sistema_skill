package com.teste.tecnico.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class UsuarioSkillResponseDTO {

    private Long id;
    private String nome;
    private String descricao;
    private String imagemUrl;
    private String level;

}
