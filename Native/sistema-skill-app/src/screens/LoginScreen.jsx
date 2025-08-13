import React, {useState,useContext, useEffect} from "react";
import{ AuthContext} from "../context/AuthContext";
import { Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
    Container,
    Input,
    Button,
    ButtonText,
    CheckBoxContainer,
    CheckBox,
    CheckBoxLabel,
    PasswordContainer,
    ShowPasswordButton,
    ShowPasswordText,
    RegisterButton,
    RegisterText
} from '../styles/login-styles';

export default function LoginScreen({navigation}) {
    const{login} = useContext(AuthContext);
    const[email,setEmail] = useState('');
    const[senha,setSenha] = useState('');
    const[mostrarSenha,setMostrarSenha] = useState(false);
    const[lembrarMe,setLembrarMe] = useState(false);

    useEffect(() => {
        const loadCredentials = async () => {
            try {
                const savedEmail = await AsyncStorage.getItem('email');
                const savedSenha = await AsyncStorage.getItem('senha');
                if (savedEmail && savedSenha) {
                    setEmail(savedEmail);
                    setSenha(savedSenha);
                    setLembrarMe(true);
                }
            } catch (error) {
                console.error('Erro ao carregar credenciais:', error);
            }
        };
        loadCredentials();
    }, []);

    const handleLogin = async () => {
        if (!email || !senha) {
            Alert.alert('Erro', 'Por favor, preencha todos os campos.');
            return;
        }
        try {
            await login(email, senha);
            if (lembrarMe) {
                await AsyncStorage.setItem('email', email);
                await AsyncStorage.setItem('senha', senha);
            } else {
                await AsyncStorage.removeItem('email');
                await AsyncStorage.removeItem('senha');
            }
                navigation.replace('Home');
        }catch (error) {
            console.error('Erro ao fazer login:', error);
            Alert.alert('Erro', 'E-mail ou senha inválidos.');
        }
    };
    return(
        <Container>
        <Input
            placeholder="E-mail"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
        />
        <PasswordContainer>
        <Input
            placeholder="Senha"
            secureTextEntry={!mostrarSenha}
            value={senha}
            onChangeText={setSenha}
            style={{ flex: 1 }}
        />

        <ShowPasswordButton onPress={() => setMostrarSenha(!mostrarSenha)}>
            <ShowPasswordText>{mostrarSenha ? "Ocultar" : "Mostrar"}</ShowPasswordText>
        </ShowPasswordButton>
        </PasswordContainer>    

        <CheckBoxContainer onPress={()=>setLembrarMe(!lembrarMe)}>
            <CheckBox>{lembrarMe ? "☑" : "☐"}</CheckBox>
            <CheckBoxLabel>Gravar senha</CheckBoxLabel>
        </CheckBoxContainer>

        <Button onPress={handleLogin}>
            <ButtonText>Entrar</ButtonText>
        </Button>

        <RegisterButton onPress={()=> navigation.navigate("Register")}>
            <RegisterText>Cadastrar-se</RegisterText>
        </RegisterButton>
            </Container>
    );
}
