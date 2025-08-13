import AppRoutes from "./routes/AppRoutes";
import { AuthProvider } from "./context/AuthContext";
import { GlobalStyle } from "./globalStyles";
import { BrowserRouter } from "react-router-dom";

function App(){
    return (
       <BrowserRouter>
        <AuthProvider>
            <GlobalStyle/>
            <AppRoutes/>
        </AuthProvider>
       </BrowserRouter>
    );
}

export default App;