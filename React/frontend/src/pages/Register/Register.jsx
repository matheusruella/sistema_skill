import React, { useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";
import {
  GlobalStyle,
  Container,
  Card,
  Title,
  Form,
  Input,
  Button,
  PasswordGroup,
  ShowPasswordButton
} from './styles';

export default function Register() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [mostrarConfirmar, setMostrarConfirmar] = useState(false);

  const handleRegister = async () => {
    if (!email || !senha || !confirmarSenha) {
      alert("Preencha todos os campos");
      return;
    }
    if (senha !== confirmarSenha) {
      alert("As senhas não coincidem");
      return;
    }

    try {
      await api.post("/usuarios", {
        email,
        senha,
      });

      alert("Cadastro realizado com sucesso!");
      navigate("/login");
    } catch (error) {
      alert("Erro ao cadastrar usuário");
      console.error("Erro no cadastro", error);
    }
  };

  return (
    <>
      <GlobalStyle />
      <Container>
        <Card>
          <Form>
            <Title>Cadastrar-se</Title>
            <Input
              type="text"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            
            <PasswordGroup>
              <Input
                type={mostrarSenha ? "text" : "password"}
                placeholder="Senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
              />
              <ShowPasswordButton onClick={() => setMostrarSenha(!mostrarSenha)}>
                {mostrarSenha ? "Ocultar" : "Mostrar"}
              </ShowPasswordButton>
            </PasswordGroup>

            <PasswordGroup>
              <Input
                type={mostrarConfirmar ? "text" : "password"}
                placeholder="Confirmar Senha"
                value={confirmarSenha}
                onChange={(e) => setConfirmarSenha(e.target.value)}
              />
              <ShowPasswordButton onClick={() => setMostrarConfirmar(!mostrarConfirmar)}>
                {mostrarConfirmar ? "Ocultar" : "Mostrar"}
              </ShowPasswordButton>
            </PasswordGroup>

            <Button onClick={handleRegister}>Salvar</Button>
            <Button onClick={() => navigate("/login")} className="back-btn">
              Voltar
            </Button>
          </Form>
        </Card>
      </Container>
    </>
  );
}