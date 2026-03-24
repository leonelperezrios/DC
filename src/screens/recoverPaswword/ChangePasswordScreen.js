import React from 'react';
import ChangePasswordForm from "@components/recoverPassword/ChangePasswordForm";
import ViewFatherComponent from "@components/globals/ViewFatherComponent";

const ChangePasswordScreen = () => {

    return (
        <ViewFatherComponent padding={24}>
            <ChangePasswordForm />
        </ViewFatherComponent>
    )
}

export default ChangePasswordScreen;