import React, { useContext, useState, useEffect } from 'react';
import { StyleSheet, TouchableHighlight } from "react-native";
import { Text, Center, Image, Box } from "native-base";
import "@utils/i18n";
import { useTranslation } from "react-i18next";
import AlertStatus from "@components/globals/AlertStatus";
import { AuthContext } from "@context/AuthContext";
import Logo from '@assets/LOGO-V2.png';
import ButtonCustom from "@components/globals/ButtonCustom";


const RegisterForm = (props) => {

    const { navigation } = props;

    const [options, setOptions] = useState(0);
    const [error, setError] = useState();
    const [status, setStatus] = useState();

    const { isLoading } = useContext(AuthContext);

    const { t } = useTranslation();

    const optTecnico = () => {
        setOptions(3);
    }
    const optCliente = () => {
        setOptions(2);
    }

    const goToRegisterTechnicalFirst = () => {
        navigation.navigate('RegisterTechnicalFirst', { options });
    }
    const gotToRegisterClientFirst = () => {
        navigation.navigate('RegisterClientFirst', { options });
    }
    const goToLogin = () => {
        navigation.navigate('Login');
    }

    useEffect(() => {
        if (options === 2) {
            gotToRegisterClientFirst();
        }
        if (options === 3) {
            goToRegisterTechnicalFirst();
        }
        setOptions(0);
    }, [options])

    return (
        <Center w='100%' mt={90} mb={50}>
            {
                error !== undefined ? <AlertStatus message={error} status={status} /> : ""
            }
            <Center alignItems="center" >
                <Box alignItems="center">
                    <Image mb='10' w='111' h='70' source={Logo} alt="DC Potential logo" />
                    <Text mt={100} fontWeight='bold' fontSize='2xl'>{t('howToRegister')}</Text>
                </Box>
                <Center style={styles.content}>
                    <TouchableHighlight
                        style={options === 2 ? styles1.boton1 : styles.boton1}
                        onPress={optCliente}
                        activeOpacity={0.9}
                        underlayColor={'#00b6c4'}
                    >
                        <Text
                            textAlign='center'
                            style={options === 2 ? { color: 'white' } : { color: 'black' }}
                        >{t('client')}</Text>
                    </TouchableHighlight>

                    <TouchableHighlight
                        style={options === 3 ? styles2.boton2 : styles.boton2}
                        onPress={optTecnico}
                        activeOpacity={0.9}
                        underlayColor={'#00b6c4'}
                    >
                        <Text
                            textAlign='center'
                            style={options === 3 ? { color: 'white' } : { color: 'black' }}
                        >{t('technical')}</Text>
                    </TouchableHighlight>
                </Center>
            </Center>
            <Box w={250} mt={320}>
                <Center>{t("haveAccount")}</Center>
                <ButtonCustom
                    handler={goToLogin}
                    title={t('login')}
                    loading={isLoading}
                />
            </Box>
        </Center>
    )
}

const styles = StyleSheet.create({

    content: {
        flexDirection: "row"
    },
    boton1: {
        width: 100,
        height: 50,
        textDecorationColor: 'black',
        backgroundColor: 'transparent',
        borderColor: '#00b6c4',
        borderWidth: 1,
        justifyContent: "space-around",
        marginHorizontal: 20,
        marginTop: 10,
        marginBottom: 10,
        borderRadius: 20,
    },
    boton2: {
        width: 100,
        height: 50,
        textDecorationColor: 'black',
        backgroundColor: 'transparent',
        borderColor: '#00b6c4',
        borderWidth: 1,
        justifyContent: "space-around",
        marginHorizontal: 20,
        marginTop: 10,
        marginBottom: 10,
        borderRadius: 20,
    }
});

const styles1 = StyleSheet.create({
    boton1: {
        width: 100,
        height: 50,
        backgroundColor: '#00b6c4',
        borderColor: '#00b6c4',
        borderWidth: 1,
        justifyContent: "space-around",
        marginHorizontal: 20,
        marginTop: 10,
        marginBottom: 10,
        borderRadius: 20,
    }
});

const styles2 = StyleSheet.create({
    boton2: {
        width: 100,
        height: 50,
        backgroundColor: '#00b6c4',
        borderColor: '#00b6c4',
        borderWidth: 1,
        justifyContent: "space-around",
        marginHorizontal: 20,
        marginTop: 10,
        marginBottom: 10,
        borderRadius: 20,
    }
});

export default RegisterForm;