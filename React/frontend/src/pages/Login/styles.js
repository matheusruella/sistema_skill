import styled, { createGlobalStyle } from "styled-components";

// Adicionar a importação da fonte no index.html

export const GlobalStyle = createGlobalStyle`
  body {
    background-color: #121212;
    color: #e0e0e0;
    font-family: 'Poppins', sans-serif;
  }
`;

export const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 2rem;
`;

export const Card = styled.div`
  background-color: #1e1e1e;
  border-radius: 12px;
  padding: 3rem;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.4);
  width: 100%;
  max-width: 450px;
  text-align: center;
`;

export const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  color: #f5f5f5;
  margin-bottom: 2rem;
  letter-spacing: 1px;
`;

export const Form = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const Input = styled.input`
  width: 100%;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  border: 1px solid #444;
  background-color: #2a2a2a;
  color: #e0e0e0;
  font-size: 1rem;
  transition: border-color 0.3s ease;
  &:focus {
    outline: none;
    border-color: #6f42c1;
  }
  &::placeholder {
    color: #888;
  }
`;

export const PasswordGroup = styled.div`
  display: flex;
  position: relative;
  width: 100%;
  align-items: center;

  ${Input} {
    padding-right: 4rem; /* Espaço para o botão */
  }
`;

export const ShowPasswordButton = styled.button`
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: #6f42c1;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: color 0.3s ease;

  &:hover {
    color: #9871f5;
  }
`;

export const Button = styled.button`
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 1rem;
  margin-top: 1rem;

  background-color: #007bff;
  color: #fff;

  &:hover {
    background-color: #0056b3;
    box-shadow: 0 4px 8px rgba(0, 123, 255, 0.4);
  }
  
  &.register-btn {
    background-color: #6c757d;
    color: #fff;
    &:hover {
      background-color: #5a6268;
      box-shadow: 0 4px 8px rgba(108, 117, 125, 0.4);
    }
  }
`;

export const CheckboxGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.5rem;
`;

export const Checkbox = styled.input`
  /* Estilos personalizados para o checkbox */
  width: 1rem;
  height: 1rem;
  accent-color: #6f42c1;
  cursor: pointer;
`;

export const CheckboxLabel = styled.label`
  font-size: 1rem;
  color: #b0b0b0;
  cursor: pointer;
`;