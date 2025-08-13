import React, { useContext} from "react";
import { AuthContext } from "../context/AuthContext";
import AuthRoutes from "./AuthRoutes";
import AppRoutes from "./AppRoutes";
import { NavigationContainer } from "@react-navigation/native";
import { ActivityIndicator, View } from "react-native"

export default function Routes() {
    const {user, loading} = useContext(AuthContext)
    // const { token } = useContext(AuthContext);

    if(loading){
        return(
            <View style={{flex: 1, justifyContent:"center", alignItms: "center"}}>
                <ActivityIndicator size="large" color="#0000ff"/>
            </View>
        )
    }
    return(
    <NavigationContainer>
    { user ? <AppRoutes /> : <AuthRoutes />}
    </NavigationContainer>
    )
}