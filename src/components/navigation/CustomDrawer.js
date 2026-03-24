import React, {useContext} from 'react';
import {View, Image, Box, ScrollView} from 'native-base';
import {DrawerContentScrollView, DrawerItemList} from "@react-navigation/drawer";
import ButtonCustom from "@components/globals/ButtonCustom";
import {AuthContext} from "@context/AuthContext";
import {useTranslation} from "react-i18next";
import "@utils/i18n";

const CustomDrawer = (props) => {

    const {logout, isLoading} = useContext(AuthContext);

    const {t} = useTranslation();

    return (
        <View flex={1} py={10}>
            <DrawerContentScrollView {...props} contentContainerStyle={{
                height: '100%',
            }}>
                <Image mb={5} source={require('@assets/logo-menu.png')} alt='DC' w='200' h='76'/>
                <ScrollView>
                    <DrawerItemList {...props}/>
                </ScrollView>
            </DrawerContentScrollView>
            <View>
                <Image source={require('@assets/bars-menu.png')} alt='DC' w='200' h='103'/>
                <Box px={5}>
                    <ButtonCustom
                    handler={logout}
                    title={t('logout')}
                    loading={isLoading}
                    bg={2}/>
                </Box>
            </View>
        </View>
    )
}

export default CustomDrawer;