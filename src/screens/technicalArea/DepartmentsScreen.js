import React, {useContext, useEffect, useState} from 'react';
import {ScrollView, Center} from "native-base";
import {ImageBackground} from "react-native";
import ButtonCustom from "@components/globals/ButtonCustom";
import "@utils/i18n";
import {useTranslation} from "react-i18next";
import TreeList from "@components/technicalArea/TreeList";

const DepartmentsScreen = (props) => {

    const {navigation} = props;

    const {t} = useTranslation();

    const goToCreateDepartment = () => {
        navigation.navigate('CreateDepartment');
    }

    const goToEditDepartment = (departmentId) => {
        navigation.navigate('EditDepartment', {
            departmentId
        });
    }

    const resetNavigator = () => {
        navigation.reset({
            index: 0,
            routes: [{name: 'Departments'}],
        });
    }

    return (
        <Center bg='bg.400' flex={1} w="100%" safeArea>
            <ImageBackground source={require('@assets/dc-bg.png')} style={{width: '100%', height: '100%'}}>
                <Center>
                    <ScrollView pt={8} w='100%' maxW='320'>
                        <ButtonCustom
                            handler={goToCreateDepartment}
                            title={t('technicalArea.create')}
                        />
                        <TreeList handler={goToEditDepartment} reset={resetNavigator} />
                    </ScrollView>
                </Center>
            </ImageBackground>
        </Center>
    );
}

export default DepartmentsScreen;