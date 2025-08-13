import React, { useState } from "react";
import { Alert } from "react-native";
import api from "../services/api";
import {
  Container,
  Title,
  Input,
  Button,
  ButtonText,
  LoginLinkButton,
  LoginLinkText,
  PasswordContainer,
  ShowPasswordButton,
  ShowPasswordText,
} from "../styles/register-styles";

export default function RegisterScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [mostrarConfirmar, setMostrarConfirmar] = useState(false);

  const handleRegister = async () => {
    if (!email || !senha || !confirmarSenha) {
      Alert.alert("Erro", "Preencha todos os campos.");
      return;
    }

    if (senha !== confirmarSenha) {
      Alert.alert("Erro", "As senhas não coincidem.");
      return;
    }
    
    try {
      await api.post("/usuarios", { email, senha });
      Alert.alert("Sucesso", "Usuário cadastrado com sucesso!");
      navigation.replace("Login");
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Não foi possível cadastrar o usuário. Tente novamente.");
    }
  };

  return (
    <Container>
      <Title>Criar Conta</Title>
      <Input
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />
      
      <PasswordContainer>
        <Input
          placeholder="Senha"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry={!mostrarSenha}
          style={{ flex: 1 }}
        />
        <ShowPasswordButton onPress={() => setMostrarSenha(!mostrarSenha)}>
          <ShowPasswordText>{mostrarSenha ? "Ocultar" : "Mostrar"}</ShowPasswordText>
        </ShowPasswordButton>
      </PasswordContainer>

      <PasswordContainer>
        <Input
          placeholder="Confirmar senha"
          value={confirmarSenha}
          onChangeText={setConfirmarSenha}
          secureTextEntry={!mostrarConfirmar}
          style={{ flex: 1 }}
        />
        <ShowPasswordButton onPress={() => setMostrarConfirmar(!mostrarConfirmar)}>
          <ShowPasswordText>{mostrarConfirmar ? "Ocultar" : "Mostrar"}</ShowPasswordText>
        </ShowPasswordButton>
      </PasswordContainer>

      <Button onPress={handleRegister}>
        <ButtonText>Cadastrar</ButtonText>
      </Button>

      <LoginLinkButton onPress={() => navigation.replace("Login")}>
        <LoginLinkText>Já tem conta? Faça login</LoginLinkText>
      </LoginLinkButton>
    </Container>
  );
}