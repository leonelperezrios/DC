import React from 'react';
import {Heading, Text} from 'native-base';
import DynamicForm from "@components/user/DynamicForm";
import "@utils/i18n";
import {useTranslation} from "react-i18next";
import ScrollViewFatherComponent from "@components/globals/ScrollViewFatherComponent";

const UserUpdateInfoScreen = (props) => {

    const {t} = useTranslation();

    const {navigation} = props;

    const goToUser = () => {
        navigation.navigate('UserView');
    }

    return (
        <ScrollViewFatherComponent >
            <Heading textAlign='center'  my={5}>Edit user</Heading>
            <Text ml={8} mb={5} color='danger.400'> (*) {t('fieldRequired')} </Text>
            <DynamicForm redirect={goToUser}/>
        </ScrollViewFatherComponent>
    )
}

export default UserUpdateInfoScreen;