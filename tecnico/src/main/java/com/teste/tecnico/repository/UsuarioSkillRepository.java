package com.teste.tecnico.repository;

import com.teste.tecnico.entity.Skill;
import com.teste.tecnico.entity.Usuario;
import com.teste.tecnico.entity.UsuarioSkill;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UsuarioSkillRepository extends JpaRepository<UsuarioSkill, Long> {
    List<UsuarioSkill> findByUsuario(Usuario usuario);
    boolean existsByUsuarioAndSkill(Usuario usuario, Skill skill);
    Optional<UsuarioSkill>findByIdAndUsuario(Long id, Usuario usuario);
}
