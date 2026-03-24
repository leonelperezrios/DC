import React, { useContext, useState, useEffect } from 'react';
import { Text, Center, View, Image, Box, ScrollView } from "native-base";
import "@utils/i18n";
import { useTranslation } from "react-i18next";
import AlertStatus from "@components/globals/AlertStatus";
import TechnicalFormFourth from "@components/register/TechnicalFormFourth";
import Logo from '@assets/LOGO-V2.png';
import { CALENDAR } from 'expo-permissions';
import { AuthContext } from "@context/AuthContext";


const RegisterTechnicalFourth = (props) => {

    const [error, setError] = useState();
    const [status, setStatus] = useState();
    const { createUserInfo } = useContext(AuthContext);

    const { t } = useTranslation();

    const goToBackPage = () => {
        props.navigation.goBack();
    }

    const errors = async (data) => {
        await data;
        if (data === 1) {
            setError(t('errorRegisterUser'));
            setStatus(`error`)
        } else if (data === undefined) {
            setError(createUserInfo.message);
            setStatus(`success`);
        }
    }

    useEffect(() => {
        errors(createUserInfo.code_error);
    }, [createUserInfo])

    return (        
            <Center w='100%' mt={10} mb={50}>
                <Image mb='5' w='111' h='70' source={Logo} alt="DC Potential logo" />
                {
                    error !== undefined ? <AlertStatus message={error} status={status} /> : ""
                }
                <Box w='80%'>
                    <Box>
                        <TechnicalFormFourth
                            data1={props.route.params.data1}
                            data2={props.route.params.data2}
                            selectedObjectItemsCol={props.route.params.selectedObjectItemsCol}
                            selectedObjectItemsUsa={props.route.params.selectedObjectItemsUsa}
                            areaTechnicalXCountries={props.route.params.areaTechnicalXCountries}
                            handler={goToBackPage}
                        />
                    </Box>
                </Box>
            </Center>
    )
}

export default RegisterTechnicalFourth;