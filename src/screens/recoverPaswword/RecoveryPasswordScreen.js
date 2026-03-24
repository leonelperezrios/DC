import React from 'react';
import {ImageBackground} from "react-native";
import {Center, View} from "native-base";
import RecoverPasswordForm from "@components/recoverPassword/RecoverPasswordForm";
import ViewFatherComponent from "@components/globals/ViewFatherComponent";

export default function RecoveryPasswordScreen(props) {

    const {navigation} = props;

    const sendRequestChangePassword = () => {
        navigation.navigate('VerifyCode');
    }

    return (
        <ViewFatherComponent padding={24}>
            <RecoverPasswordForm handle={sendRequestChangePassword}/>
        </ViewFatherComponent>
    )
}