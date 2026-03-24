import React, {useContext, useEffect} from 'react';
import {Box,Heading, Text, Image} from 'native-base';
import {AuthContext} from "@context/AuthContext";
import ButtonCustom from "@components/globals/ButtonCustom";
import Spinner from "react-native-loading-spinner-overlay";
import "@utils/i18n";
import {useTranslation} from "react-i18next";
import ScrollViewFatherComponent from "@components/globals/ScrollViewFatherComponent";

export default function HomeScreen(props) {
    const {userInfo, logout, isLoading, validateToken} = useContext(AuthContext);

    const {t} = useTranslation();

    const {navigation} = props;

    // useEffect(() => {
    //     return navigation.addListener('focus', () => {
    //         validateToken();
    //     });
    // } , [navigation]);

    // if (isLoading) {
    //     return <Spinner visible={isLoading}/>
    // }

    return (
       <ScrollViewFatherComponent padding={12}>
           <Heading textAlign='center'>{`Bienvenido a la aplicación ${userInfo.data.name}`}</Heading>
           <Box w='100%' my='5' bg='white' p={8} borderRadius={20}>
               <Text my='3'>{`Email: ${userInfo.data.email}`}</Text>
               <Text my='3'>{`Name: ${userInfo.data.name}`}</Text>
               <Text my='3'>{`Expiration: ${userInfo.data.expiration_date}`}</Text>
               <ButtonCustom 
               handler={logout}
               title={t('logout')}
               loading={isLoading}
               />
           </Box>
       </ScrollViewFatherComponent>
    )
}