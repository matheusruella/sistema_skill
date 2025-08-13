import React, { useState, useEffect } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";
import {
  GlobalStyle, // Adicionar GlobalStyle para o corpo da página
  Container,
  Card, // Novo container para o formulário
  Title, // Título estilizado
  Form,
  Input,
  Button,
  PasswordGroup, // Novo grupo para o input e botão de senha
  ShowPasswordButton,
  CheckboxGroup, // Novo grupo para o checkbox
  CheckboxLabel,
  Checkbox
} from './styles';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [lembrar, setLembrar] = useState(false);

  useEffect(() => {
    const savedEmail = localStorage.getItem("savedEmail");
    const savedSenha = localStorage.getItem("savedSenha");
    if (savedEmail && savedSenha) {
      setEmail(savedEmail);
      setSenha(savedSenha);
      setLembrar(true);
    }
  }, []);

  const handleLogin = async () => {
    if (!email || !senha) {
      alert("Preencha todos os campos");
      return;
    }

    try {
      const { data } = await api.post("/auth/login", {
        email,
        senha,
      });

      localStorage.setItem("token", data.token);

      if (lembrar) {
        localStorage.setItem("savedEmail", email);
        localStorage.setItem("savedSenha", senha);
      } else {
        localStorage.removeItem("savedEmail");
        localStorage.removeItem("savedSenha");
      }

      navigate("/home");
    } catch (error) {
      alert("Login inválido");
      console.error("Erro no login", error);
    }
  };

  return (
    <>
      <GlobalStyle />
      <Container>
        <Card>
          <Form>
            <Title>Login</Title>
            <Input
              type="text"
              placeholder="E-mail"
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
            <CheckboxGroup>
              <Checkbox
                type="checkbox"
                checked={lembrar}
                onChange={(e) => setLembrar(e.target.checked)}
                id="lembrar-senha"
              />
              <CheckboxLabel htmlFor="lembrar-senha">Lembrar senha</CheckboxLabel>
            </CheckboxGroup>
            <Button onClick={handleLogin}>Entrar</Button>
            <Button onClick={() => navigate("/register")} className="register-btn">
              Cadastrar-se
            </Button>
          </Form>
        </Card>
      </Container>
    </>
  );
}