import React from "react";
import {  createNativeStackNavigator} from "@react-navigation/native-stack";
import Login from "../screens/LoginScreen"
import RegisterScreen from "../screens/RegisterScrenn";

const Stack = createNativeStackNavigator();

export default function AuthRoutes() {
    return (
        <Stack.Navigator>
            <Stack.Screen
                name="Login"
                component={Login}
                options={{ headerShown: false }}
            />
            <Stack.Screen
            name="Register"
            component={RegisterScreen}
            options={{headerShown:false}}
            />
        </Stack.Navigator> 
    );
}