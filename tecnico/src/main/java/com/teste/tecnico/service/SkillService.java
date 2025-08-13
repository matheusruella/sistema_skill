package com.teste.tecnico.service;

import com.teste.tecnico.dto.SkillCreateDTO;
import com.teste.tecnico.dto.SkillResponseDTO;
import com.teste.tecnico.entity.Skill;
import com.teste.tecnico.repository.SkillRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SkillService {

    private final SkillRepository skillRepository;

    public List<SkillResponseDTO> listarTodas(){
        List<Skill> lista = skillRepository.findAll();

        return lista.stream().map(skill ->
                new SkillResponseDTO(
                        skill.getId(),
                        skill.getNome(),
                        skill.getDescricao(),
                        skill.getImagemUrl()
                )
        ).collect(Collectors.toList());
    }

}
