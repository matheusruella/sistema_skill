import axios from "axios"
import { getData } from "../utils/storage";

const api = axios.create({
    baseURL:"http://localhost:8080"
});

api.interceptors.request.use((config)=>{
    const token = getData("token");
    if(token){
        config.headers.Authorization= `Bearer ${token}`
    }
    return config;
})

export default api;