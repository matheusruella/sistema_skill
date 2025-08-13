package com.teste.tecnico.service;

import com.teste.tecnico.dto.SkillResponseDTO;
import com.teste.tecnico.dto.UsuarioSkillCreateDTO;
import com.teste.tecnico.dto.UsuarioSkillResponseDTO;
import com.teste.tecnico.dto.UsuarioSkillUpdateDTO;
import com.teste.tecnico.entity.Skill;
import com.teste.tecnico.entity.Usuario;
import com.teste.tecnico.entity.UsuarioSkill;
import com.teste.tecnico.repository.SkillRepository;
import com.teste.tecnico.repository.UsuarioRepository;
import com.teste.tecnico.repository.UsuarioSkillRepository;
import jakarta.persistence.EntityNotFoundException;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UsuarioSkillService {

    private final UsuarioSkillRepository usuarioSkillRepository;
    private final SkillRepository skillRepository;
    private final UsuarioRepository usuarioRepository;

    private Usuario getUsuarioAutenticado(){
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return usuarioRepository.findByEmail(email).orElseThrow(()-> new EntityNotFoundException("Usuário não encontrado"));
    }

    public List<UsuarioSkillResponseDTO>listaDoUsuarioLogado(){
        Usuario usuario= getUsuarioAutenticado();

        List<UsuarioSkill> lista= usuarioSkillRepository.findByUsuario(usuario);

        return lista.stream().map(us->
                new UsuarioSkillResponseDTO(
                        us.getId(),
                        us.getSkill().getNome(),
                        us.getSkill().getDescricao(),
                        us.getSkill().getImagemUrl(),
                        us.getLevel()
                )
        ).collect(Collectors.toList());
    }

    public List<SkillResponseDTO> listarTodas(){
        return skillRepository.findAll().stream().map(skill -> new SkillResponseDTO(
                skill.getId(),
                skill.getNome(),
                skill.getDescricao(),
                skill.getImagemUrl()
        ))
                .toList();
    }

    @Transactional
    public void adicionar (UsuarioSkillCreateDTO dto){
        Usuario usuario = getUsuarioAutenticado();
        Skill skill = skillRepository.findById(dto.getSkillId()).orElseThrow(()->new EntityNotFoundException("Skill não encontrada"));

        if(usuarioSkillRepository.existsByUsuarioAndSkill(usuario,skill)){
            throw new IllegalArgumentException("Skill já associada a este usuário");
        }
        UsuarioSkill usuarioSkill = new UsuarioSkill(null,usuario,skill,dto.getLevel());
        usuarioSkillRepository.save(usuarioSkill);
    }

    @Transactional
    public void atualizer (Long id, UsuarioSkillUpdateDTO dto){
        UsuarioSkill usuarioSkill = usuarioSkillRepository.findById(id).orElseThrow(()->new EntityNotFoundException("Associação não encontrada"));

        usuarioSkill.setLevel(dto.getLevel());

    }

    @Transactional
    public void remover (Long id){
        if(!usuarioSkillRepository.existsById(id)){
            throw new EntityNotFoundException("Associação não encontrada");
        }
        usuarioSkillRepository.deleteById(id);
    }

}
