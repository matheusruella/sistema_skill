import { createContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { saveData, getData, removeData } from "../utils/storage";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [token, setToken] = useState(getData("token"));

  const login = async (login, senha, remember) => {
    try {
      const { data } = await api.post("/auth/login", { login, senha });
      saveData("token", data.token);
      setToken(data.token);

      if (remember) {
        saveData("savedCredentials", { login, senha });
      } else {
        removeData("savedCredentials");
      }

      navigate("/home");
    } catch (err) {
      alert("Usuário ou senha inválidos");
    }
  };

  const logout = () => {
    setToken(null);
    removeData("token");
    navigate("/login");
  };

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};