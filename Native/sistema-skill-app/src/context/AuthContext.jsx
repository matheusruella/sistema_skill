import React, { createContext, useState,useEffect } from "react";
import api from "../services/api";
import { Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(()=>{
    const loadStoredData = async()=>{
    try{
      const storedToken = await AsyncStorage.getItem('@token');
      const stoderUser = await AsyncStorage.getItem('@user');

      if(storedToken && stoderUser){
        setToken(storedToken);
        setUser(JSON.parse(stoderUser));
        api.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`
      }
    }catch(error){
      console.error("Erro ao carregar dados do AsyncStorage", error);
    }finally{
      setLoading(false);
    }
  }
  loadStoredData();

},[]);

  const login = async (email, senha) => {
    try {
      const response = await api.post("/auth/login", { email, senha });
      const tokenRecebido = response.data.token;
      const usuarioRecebido = response.data.usuario;

      setToken(tokenRecebido);
      setUser(usuarioRecebido);
      api.defaults.headers.common["Authorization"] = `Bearer ${tokenRecebido}`;

      await AsyncStorage.setItem('@token', tokenRecebido);
      await AsyncStorage.setItem('@user',JSON.stringify(usuarioRecebido));
    } catch (error) {
      Alert.alert("Erro ao fazer login", "Verifique seu e-mail e senha");
    }
  };

  const logout = async () => {
    setToken(null);
    setUser(null);
    delete api.defaults.headers.common["Authorization"];
    await AsyncStorage.removeItem('@token');
    await AsyncStorage.removeItem('@user');
    };

  return (
    <AuthContext.Provider value={{ token, user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
