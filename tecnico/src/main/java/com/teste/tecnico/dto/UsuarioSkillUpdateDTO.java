package com.teste.tecnico.dto;

import lombok.Getter;
import lombok.Setter;

import javax.validation.constraints.NotNull;

@Getter
@Setter
public class UsuarioSkillUpdateDTO {

    @NotNull(message = "O nível é obrigatório")
    private String level;

}
