import React, { useEffect, useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Header,
  Title,
  Button,
  MainContent,
  SkillsSection,
  AddSkillSection,
  SectionTitle,
  SkillsGrid,
  SkillCard,
  SkillImage,
  SkillDetails,
  SkillName,
  SkillLevelGroup,
  SkillLevelInput,
  SkillDescription, // Novo componente para a descrição
  SkillActions,
  NoSkillsMessage,
  ModalContainer,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  FormSelect,
  FormInput
} from './styles';

export default function Home() {
  const navigate = useNavigate();
  const [usuarioSkills, setUsuarioSkills] = useState([]);
  const [skills, setSkills] = useState([]);
  const [novaSkill, setNovaSkill] = useState("");
  const [novoLevel, setNovoLevel] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/login");
    }
  }, [token, navigate]);

  useEffect(() => {
    if (token) {
      carregarUsuarioSkills();
      carregarSkills();
    }
  }, [token]);

  const carregarUsuarioSkills = async () => {
    try {
      const { data } = await api.get("/usuario-skills", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsuarioSkills(data);
    } catch (error) {
      console.error("Erro ao carregar skills do usuário", error);
    }
  };

  const carregarSkills = async () => {
    try {
      const { data } = await api.get("/skills", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSkills(data);
    } catch (error) {
      console.error("Erro ao carregar lista de skills", error);
    }
  };

  const adicionarSkill = async () => {
    if (!novaSkill || !novoLevel) {
      alert("Selecione a skill e insira o nível");
      return;
    }
    try {
      await api.post(
        "/usuario-skills",
        {
          skillId: novaSkill,
          level: novoLevel,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNovaSkill("");
      setNovoLevel("");
      carregarUsuarioSkills();
      setIsModalOpen(false);
    } catch (error) {
      console.error("Erro ao adicionar skill", error);
    }
  };

  const atualizarLevel = async (id, novoValor) => {
    try {
      await api.put(
        `/usuario-skills/${id}`,
        { level: novoValor },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      carregarUsuarioSkills();
    } catch (error) {
      console.error("Erro ao atualizar skill", error);
    }
  };

  const excluirSkill = async (id) => {
    if (!window.confirm("Tem certeza que deseja excluir esta skill?")) return;
    try {
      await api.delete(`/usuario-skills/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      carregarUsuarioSkills();
    } catch (error) {
      console.error("Erro ao excluir skill", error);
    }
  };

  const handleCancel = () => {
    setNovaSkill("");
    setNovoLevel("");
    setIsModalOpen(false);
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <Container>
      <Header>
        <Title>Minhas Skills</Title>
        <Button onClick={logout} className="logout-button">
          Logout
        </Button>
      </Header>

      <MainContent>
        <SkillsSection>
          <SectionTitle>Minhas Skills</SectionTitle>
          <SkillsGrid>
            {usuarioSkills.length > 0 ? (
              usuarioSkills.map((skill) => (
                <SkillCard key={skill.id}>
                  <SkillImage src={skill.imagemUrl} alt={skill.nome} />
                  <SkillDetails>
                    <SkillName>{skill.nome}</SkillName>
                    {/* Adicionar a descrição da skill aqui */}
                    <SkillDescription>{skill.descricao}</SkillDescription>
                    <SkillLevelGroup>
                      <label>Level:</label>
                      <SkillLevelInput
                        type="text"
                        value={skill.level}
                        onChange={(e) => {
                          const novoValor = e.target.value;
                          setUsuarioSkills((prev) =>
                            prev.map((s) =>
                              s.id === skill.id ? { ...s, level: novoValor } : s
                            )
                          );
                        }}
                      />
                    </SkillLevelGroup>
                    <SkillActions>
                      <Button onClick={() => atualizarLevel(skill.id, skill.level)} className="update-button">
                        Atualizar
                      </Button>
                      <Button onClick={() => excluirSkill(skill.id)} className="delete-button">
                        Excluir
                      </Button>
                    </SkillActions>
                  </SkillDetails>
                </SkillCard>
              ))
            ) : (
              <NoSkillsMessage>Você ainda não tem skills cadastradas.</NoSkillsMessage>
            )}
          </SkillsGrid>
        </SkillsSection>

        <AddSkillSection>
          <SectionTitle>Adicionar Skill</SectionTitle>
          <Button onClick={() => setIsModalOpen(true)} className="add-button">
            Adicionar
          </Button>
        </AddSkillSection>
      </MainContent>

      {isModalOpen && (
        <ModalContainer>
          <ModalContent>
            <ModalHeader>
              <SectionTitle>Adicionar Nova Skill</SectionTitle>
            </ModalHeader>
            <ModalBody>
              <FormSelect
                value={novaSkill}
                onChange={(e) => setNovaSkill(e.target.value)}
              >
                <option value="">Selecione a skill</option>
                {skills.map((skill) => (
                  <option key={skill.id} value={skill.id}>
                    {skill.nome}
                  </option>
                ))}
              </FormSelect>
              <FormInput
                type="text"
                placeholder="Level (ex: 1-10)"
                value={novoLevel}
                onChange={(e) => setNovoLevel(e.target.value)}
              />
            </ModalBody>
            <ModalFooter>
              <Button onClick={adicionarSkill} className="save-button">
                Salvar
              </Button>
              <Button onClick={handleCancel} className="cancel-button">
                Cancelar
              </Button>
            </ModalFooter>
          </ModalContent>
        </ModalContainer>
      )}
    </Container>
  );
}