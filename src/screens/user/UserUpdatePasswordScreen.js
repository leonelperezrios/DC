import React from "react";
import {Heading} from "native-base";
import UpdatePasswordForm from "@components/user/UpdatePasswordForm";
import "@utils/i18n";
import {useTranslation} from "react-i18next";
import ViewFatherComponent from "@components/globals/ViewFatherComponent";

const UserUpdatePasswordScreen = (props) => {

    const {t} = useTranslation();
    const {navigation} = props;

    const goToUser = () => {
        navigation.navigate('UserView');
    }

    return (
        <ViewFatherComponent>
            <Heading textAlign='center'>{t('updatePassword')}</Heading>
            <UpdatePasswordForm title="Update Password" redirect={goToUser}/>
        </ViewFatherComponent>
    )
}

export default UserUpdatePasswordScreen;