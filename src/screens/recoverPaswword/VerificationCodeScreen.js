import React from 'react';
import { ImageBackground} from "react-native";
import {Heading, Center, View, Text} from 'native-base';
import {useTranslation} from "react-i18next";
import "@utils/i18n";
import VerificationCodeForm from "@components/recoverPassword/VerificationCodeForm";
import ViewFatherComponent from "@components/globals/ViewFatherComponent";

const VerificationCodeScreen = (props) => {

    const  { navigation } = props;

    const { t } = useTranslation();

    const verifyCode = () => {
        navigation.navigate('ChangePassword');
    }

    return (
        <ViewFatherComponent padding={24}>
            <Text my={3}>{t('verificationInstructions')}</Text>
            <VerificationCodeForm handle={verifyCode} />
        </ViewFatherComponent>
    )
}

export default VerificationCodeScreen