import React, {useState} from "react";
import {NativeBaseProvider, extendTheme, StatusBar} from "native-base";
import {NavigationContainer} from "@react-navigation/native";
import themeConfig from '@utils/themeConfig';
import AuthProvider from "@context/AuthContext";
import NavigationAuth from "@navigation/NavigationAuth";

export const theme = extendTheme(themeConfig);

export default function App() {

    return (
        <AuthProvider>
            <NativeBaseProvider theme={theme}>
                <StatusBar setBarStyle={{
                    backgroundColor: '#08204e',
                    setBarStyle: '#FFF',
                    color: '#FFF'
                }}/>
                <NavigationContainer>
                    <NavigationAuth />
                </NavigationContainer>
            </NativeBaseProvider>
        </AuthProvider>
    );
}
