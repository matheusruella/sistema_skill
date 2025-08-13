import React, { useEffect, useState, useContext } from "react";
import { FlatList, Alert, Modal, TouchableOpacity } from "react-native";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api";
import {
  Container,
  Card,
  SkillImage,
  SkillNome,
  SkillDescricao,
  SkillLevl,
  LogoutButton,
  LogoutText,
  EmptyMessage,
  ModalContainer,
  ModalContent,
  ModalTitle,
  ModalButton,
  ModalButtonText,
  AddSkillButton,
  AddSkillText,
  SkillDetails,
  Header,
  Title,
  PickerStyle,
} from "../styles/home-styles";
import { Picker } from "@react-native-picker/picker";

export default function HomeScreen() {
  const { token, logout } = useContext(AuthContext);
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState(null);

  const [addModalVisible, setAddModalVisible] = useState(false);
  const [skillDisponiveis, setSkillDisponiveis] = useState([]);
  const [selectedNewSkill, setSelectedNewSkill] = useState(null);

  useEffect(() => {
    fetchSkills();
    fetchSkillDisponiveis();
  }, []);

  const fetchSkills = async () => {
    try {
      const response = await api.get("/usuario-skills", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSkills(response.data);
    } catch (error) {
      console.error("Erro ao buscar skills:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSkillDisponiveis = async () => {
    try {
      const response = await api.get("/skills", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSkillDisponiveis(response.data);
    } catch (error) {
      console.error("Erro ao buscar skills disponíveis:", error);
      Alert.alert("Erro", "Não foi possível carregar as skills disponíveis.");
    }
  };

  const handleSkillPress = (skill) => {
    setSelectedSkill(skill);
    setModalVisible(true);
  };

  const updateSkillLevel = async (newLevel) => {
    try {
      await api.put(
        `/usuario-skills/${selectedSkill.id}`,
        { level: newLevel },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setSkills((prev) =>
        prev.map((s) =>
          s.id === selectedSkill.id ? { ...s, level: newLevel } : s
        )
      );
      setModalVisible(false);
      Alert.alert("Sucesso", "Nivel atualizado!");
    } catch (error) {
      console.error("Erro ao atualizar nivel:", error);
      Alert.alert(
        "Erro",
        "Não foi possível atualizar o nível da skill. Por favor, tente novamente."
      );
    }
  };

  const deleteSkill = async (Id) => {
    Alert.alert(
      "Confirmação",
      "Você tem certeza que deseja remover esta skill?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Remover",
          style: "destructive",
          onPress: async () => {
            try {
              await api.delete(`/usuario-skills/${Id}`, {
                headers: { Authorization: `Bearer ${token}` },
              });
              setSkills((prev) => prev.filter((s) => s.id !== Id));
              Alert.alert("Sucesso", "Skill removida com sucesso!");
            } catch (error) {
              console.error("Erro ao remover skill:", error);
              Alert.alert(
                "Erro",
                "Não foi possível remover a skill. Tente novamente."
              );
            }
          },
        },
      ]
    );
  };

  const addSkill = async () => {
    if (!selectedNewSkill) {
      Alert.alert("Atenção", "Por favor, selecione uma skill para adicionar.");
      return;
    }
    try {
      await api.post(
        "/usuario-skills",
        { skillId: selectedNewSkill, level: "Iniciante" },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setAddModalVisible(false);
      setSelectedNewSkill(null);
      fetchSkills();
      Alert.alert("Sucesso", "Skill adicionada!");
    } catch (error) {
      console.error("Erro ao adicionar skill:", error);
      Alert.alert(
        "Erro",
        "Não foi possível adicionar a skill. Tente novamente."
      );
    }
  };

  const renderSkill = ({ item }) => (
    <Card>
      <SkillImage source={{ uri: item.imagemUrl }} />
      <SkillDetails>
        <SkillNome>{item.nome}</SkillNome>
        <SkillDescricao>{item.descricao}</SkillDescricao>
        <SkillLevl>Nível: {item.level}</SkillLevl>
        <TouchableOpacity onPress={() => handleSkillPress(item)}>
          <SkillLevl style={{ color: "blue" }}>Editar nível</SkillLevl>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => deleteSkill(item.id)}>
          <SkillLevl style={{ color: "red" }}>Remover skill</SkillLevl>
        </TouchableOpacity>
      </SkillDetails>
    </Card>
  );

  return (
    <Container>
      <Header>
        <Title>Minhas Skills</Title>
        <LogoutButton onPress={logout}>
          <LogoutText>Sair</LogoutText>
        </LogoutButton>
      </Header>

      <AddSkillButton onPress={() => setAddModalVisible(true)}>
        <AddSkillText>+ Adicionar Skill</AddSkillText>
      </AddSkillButton>

      {loading ? (
        <EmptyMessage>Carregando...</EmptyMessage>
      ) : skills.length === 0 ? (
        <EmptyMessage>Você ainda não possui skills cadastradas.</EmptyMessage>
      ) : (
        <FlatList
          data={skills}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderSkill}
        />
      )}

      {/* Modal para editar nível */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <ModalContainer>
          <ModalContent>
            <ModalTitle>Selecione o novo nível</ModalTitle>
            {["Iniciante", "Intermediário", "Avançado"].map((level) => (
              <ModalButton key={level} onPress={() => updateSkillLevel(level)}>
                <ModalButtonText>{level}</ModalButtonText>
              </ModalButton>
            ))}
            <ModalButton onPress={() => setModalVisible(false)} style={{ backgroundColor: '#e74c3c' }}>
              <ModalButtonText>Cancelar</ModalButtonText>
            </ModalButton>
          </ModalContent>
        </ModalContainer>
      </Modal>

      {/* Modal para adicionar skill */}
      <Modal visible={addModalVisible} animationType="slide" transparent>
        <ModalContainer>
          <ModalContent>
            <ModalTitle>Adicionar Skill</ModalTitle>
            <Picker
              selectedValue={selectedNewSkill}
              style={PickerStyle}
              onValueChange={(itemValue) => setSelectedNewSkill(itemValue)}
            >
              <Picker.Item label="Selecione uma skill" value={null} />
              {skillDisponiveis.map((skill) => (
                <Picker.Item key={skill.id} label={skill.nome} value={skill.id} />
              ))}
            </Picker>
            <ModalButton onPress={addSkill}>
              <ModalButtonText>Adicionar</ModalButtonText>
            </ModalButton>
            <ModalButton onPress={() => setAddModalVisible(false)} style={{ backgroundColor: '#e74c3c' }}>
              <ModalButtonText>Cancelar</ModalButtonText>
            </ModalButton>
          </ModalContent>
        </ModalContainer>
      </Modal>
    </Container>
  );
}