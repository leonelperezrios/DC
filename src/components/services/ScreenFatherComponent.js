import React from 'react';
import { Center, ScrollView, Text, View } from 'native-base';
import {ImageBackground} from 'react-native';

const ScreenFatherComponent = ({children}) => {
    return (
        <Center bg='bg.400' w='100%' safeArea>
            <ImageBackground source={require('@assets/dc-bg.png')} style={{width: '100%', height: '100%'}}>
                {children}
            </ImageBackground>
        </Center>
    )
}

export default ScreenFatherComponent;