import React, { useContext } from 'react';
import { Box, Center, Heading, Image, ScrollView } from "native-base";
import { AuthContext } from "@context/AuthContext";
import "@utils/i18n";
import { useTranslation } from "react-i18next";
import LoginForm from "@components/login/LoginForm";
import Logo from '@assets/LOGO-V2.png';
import ViewFatherComponent from "@components/globals/ViewFatherComponent";

export default function LoginScreen(props) {

    const { removeDataRecoverPassword } = useContext(AuthContext);

    const { navigation } = props;
    const { t } = useTranslation();

    const goToPage = () => {
        removeDataRecoverPassword();
        navigation.navigate("recoverPassword");
    }
    const goToRegisterClient = () => {
        navigation.navigate('RegisterClientFirst');
    }
    const goToRegisterTechnical = () => {
        navigation.navigate('RegisterTechnicalFirst');
    }

    return (
        <ScrollView showsVerticalScrollIndicator={false}>
            <ViewFatherComponent padding={24}>
                <Box>
                    <Center>
                        <Image mb='10' w='111' h='70' source={Logo} alt="DC Potential logo" />
                    </Center>
                    <Heading textAlign="center" mb="5" space={3}>
                        {t('login')}
                    </Heading>
                    <LoginForm
                        handler={goToPage}
                        registerClient={goToRegisterClient}
                        registerTechnical={goToRegisterTechnical}
                    />
                </Box>
            </ViewFatherComponent>
        </ScrollView>
    )
}