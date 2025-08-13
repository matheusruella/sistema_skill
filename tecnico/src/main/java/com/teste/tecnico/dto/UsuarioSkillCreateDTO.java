package com.teste.tecnico.dto;

import lombok.Getter;
import lombok.Setter;

import javax.validation.constraints.NotNull;

@Getter
@Setter
public class UsuarioSkillCreateDTO {

    @NotNull(message = "O ID da skill é obrigatório")
    private Long skillId;

    @NotNull(message = "O nível é obrigatório")
    private String level;
}
