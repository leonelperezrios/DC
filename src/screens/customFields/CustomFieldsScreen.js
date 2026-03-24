import React, {useState, useEffect, useContext} from 'react';
import {ImageBackground} from "react-native";
import {Center, ScrollView, Divider, View} from 'native-base';
import "@utils/i18n";
import {useTranslation} from "react-i18next";
import Spinner from "react-native-loading-spinner-overlay";
import axios from "axios";
import {BASE_URL, SUFFIX_FIELDS_URL} from "@utils/config";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {AuthContext} from "@context/AuthContext";
import CustomFieldItem from "@components/customInputs/CustomFieldItem";
import CreateCustomField from "@components/customFields/CreateCustomField";

const CustomFieldsScreen = (props) => {

    const [fields, setFields] = useState([]);
    const [fieldsItems, setFieldsItems] = useState([]);
    const [archivedFields, setArchivedFields] = useState([]);
    const [isLoading, setIsLoading] = useState(false);


    const {userInfo} = useContext(AuthContext);
    const {navigation} = props;

    const getCreatedField = async () => {
        setIsLoading(true);
        await axios
            .get(`${BASE_URL}/${SUFFIX_FIELDS_URL}/tickets/`,
                {headers: {'Authorization': `Bearer ${userInfo.data.access_token}`}},)
            .then(res => {
                let dataTickets = res.data;
                setFieldsItems(dataTickets.data.customFields);
                console.log(dataTickets)
                AsyncStorage.setItem('ticketsData', JSON.stringify(dataTickets));
                setIsLoading(false);
            })
            .catch(err => {
                console.log(err);
                setIsLoading(false);
            });
    }

    const archive = async (id) => {
        setIsLoading(true);
        await axios
            .post(`${BASE_URL}/${SUFFIX_FIELDS_URL}/archive/`,
                {id: id},
                {headers: {'Authorization': `Bearer ${userInfo.data.access_token}`}},)
            .then(res => {
                let archiveField = res.data;
                setArchivedFields(archiveField.data.customFields);
                console.log(archiveField);
                setIsLoading(false);
            })
            .catch(err => {
                console.log(err);
                setIsLoading(false);
            });
    }


    const goToEditField = () => {
        navigation.navigate('EditCustomField');
    }

    const resetScreen = () => {
        navigation.reset({
            index: 0,
            routes: [{name: 'DynamicFields'}],
        });
    }

    const {t} = useTranslation();

    useEffect(() => {
        getCreatedField();
    }, []);

    return (
        <Center bg='bg.400' w='100%' safeArea>
            <ImageBackground source={require('@assets/dc-bg.png')} style={{width: '100%', height: '100%'}}>
                <Center mt={8} mb={5}>
                    {
                        isLoading ?
                            <Spinner
                                visible={isLoading}
                            /> : null
                    }

                    <ScrollView w='100%' maxW='320'>
                        <View>
                            {fieldsItems !== undefined && fieldsItems.map((item, index) => {
                                return <CustomFieldItem
                                    edit={goToEditField}
                                    archive={archive}
                                    id={item.field.id}
                                    key={index}
                                    text={item.field.name}
                                    reset={resetScreen}
                                />
                            })}
                        </View>
                        <Divider my={4} bg='dc.400'/>
                        <CreateCustomField reset={resetScreen}/>
                    </ScrollView>
                </Center>
            </ImageBackground>
        </Center>
    )
}

export default CustomFieldsScreen;