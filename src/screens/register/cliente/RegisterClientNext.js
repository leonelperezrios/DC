import React, { useContext, useState, useEffect } from 'react';
import { Text, Center, ScrollView, Image } from "native-base";
import "@utils/i18n";
import { useTranslation } from "react-i18next";
import AlertStatus from "@components/globals/AlertStatus";
import DynamicRegisterForm from "@components/register/DynamicRegisterForm";
import Logo from '@assets/LOGO-V2.png';
import { CALENDAR } from 'expo-permissions';
import { AuthContext } from "@context/AuthContext";


const RegisterClientNext = (props) => {

    const [error, setError] = useState();
    const [status, setStatus] = useState();

    const { createUserInfo } = useContext(AuthContext);

    const { t } = useTranslation();

    const goToBackPage = () => {
        props.navigation.navigate('RegisterClientFirst', [props.route.params.typeU]);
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
        <Center w='100%' mt={10} mb={10}>
            <Image mb='5' w='111' h='70' source={Logo} alt="DC Potential logo" />
            {
                error !== undefined ? <AlertStatus message={error} status={status}/> : ""
            }
            <ScrollView w='100%' maxW='330' h='100%' showsVerticalScrollIndicator={false}>
                <DynamicRegisterForm
                    typeU={props.route.params.typeU}
                    data={props.route.params.formik.values}
                    handler={goToBackPage}
                />
            </ScrollView>
        </Center>
    )
}

export default RegisterClientNext;