import React, {useContext, useState, useEffect} from 'react';
import {Heading, Center, Text, Box, View, Link} from 'native-base';
import {ImageBackground} from 'react-native';
import {useTranslation} from "react-i18next";
import "@utils/i18n";
import AccordionList from "@components/globals/AccordionList";

const ManageScreen = () => {

    const [devices, setDevices] = useState([]);


    const {t} = useTranslation();

    return (
        <Center bg='bg.400' w='100%' h='100%'>
            <ImageBackground source={require('@assets/dc-bg.png')} style={{width: '100%', height: '100%'}}>
                <Center>
                    <View w="100%" maxW="320">
                        <Center mt='5'>
                            <Heading color='lightText' textAlign='center'>Listado de opciones Bluetooth</Heading>
                            <AccordionList/>
                        </Center>
                    </View>
                </Center>
            </ImageBackground>
        </Center>
    )
}

export default ManageScreen;
